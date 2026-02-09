import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();

  include MixinAuthorization(accessControlState);
  include MixinStorage();

  type Visibility = {
    #visible;
    #hidden;
  };

  type UserProfile = {
    displayName : Text;
    bio : ?Text;
    avatar : ?Storage.ExternalBlob;
    visibility : Visibility;
  };

  type PostContent = {
    #image : Storage.ExternalBlob;
    #video : Storage.ExternalBlob;
  };

  type Post = {
    id : Text;
    author : Principal;
    timestamp : Time.Time;
    content : PostContent;
    caption : ?Text;
    visibility : Visibility;
  };

  type FollowStatus = {
    #pending;
    #approved;
    #rejected;
  };

  let profiles = Map.empty<Principal, UserProfile>();
  let posts = List.empty<Post>();
  let followRequests = Map.empty<Principal, Map.Map<Principal, FollowStatus>>();

  // Helper function to check if caller is an approved follower
  func isApprovedFollower(follower : Principal, target : Principal) : Bool {
    if (follower == target) {
      return true;
    };

    switch (profiles.get(target)) {
      case (null) { return false };
      case (?profile) {
        if (profile.visibility == #visible) {
          return true;
        };

        switch (followRequests.get(target)) {
          case (null) { return false };
          case (?requests) {
            switch (requests.get(follower)) {
              case (?#approved) { return true };
              case (_) { return false };
            };
          };
        };
      };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    profiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    switch (profiles.get(user)) {
      case (null) { null };
      case (?profile) {
        if (profile.visibility == #hidden and not isApprovedFollower(caller, user)) {
          Runtime.trap("Unauthorized: This profile is hidden");
        };
        ?profile;
      };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
  };

  public shared ({ caller }) func updateCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };
    profiles.add(caller, profile);
  };

  public shared ({ caller }) func followUser(target : Principal) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can follow");
    };

    if (caller == target) {
      Runtime.trap("Cannot follow yourself");
    };

    let targetProfile = switch (profiles.get(target)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?p) { p };
    };

    let existingRequests = switch (followRequests.get(target)) {
      case (null) { Map.empty<Principal, FollowStatus>() };
      case (?reqs) { reqs };
    };

    switch (existingRequests.get(caller)) {
      case (?_) { Runtime.trap("Follow request already exists") };
      case (null) {
        if (targetProfile.visibility == #visible) {
          existingRequests.add(caller, #approved);
        } else {
          existingRequests.add(caller, #pending);
        };
        followRequests.add(target, existingRequests);
      };
    };
  };

  public shared ({ caller }) func acceptFollowRequest(requester : Principal) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can accept follow requests");
    };

    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("You must have a profile to accept follow requests") };
      case (?_) {};
    };

    let existingRequests = switch (followRequests.get(caller)) {
      case (null) { Runtime.trap("No follow requests found") };
      case (?reqs) { reqs };
    };

    switch (existingRequests.get(requester)) {
      case (?#pending) {
        existingRequests.add(requester, #approved);
        followRequests.add(caller, existingRequests);
      };
      case (?#approved) { Runtime.trap("Request already approved") };
      case (?#rejected) { Runtime.trap("Request was rejected") };
      case (null) { Runtime.trap("No pending request found") };
    };
  };

  public query ({ caller }) func getFollowStatus(user : Principal) : async FollowStatus {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can check follow status");
    };

    if (caller == user) {
      return #approved;
    };

    switch (profiles.get(user)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        if (profile.visibility == #visible) {
          return #approved;
        };
      };
    };

    let requestsForUser = switch (followRequests.get(user)) {
      case (null) { return #pending };
      case (?requests) { requests };
    };

    switch (requestsForUser.get(caller)) {
      case (null) { #pending };
      case (?status) { status };
    };
  };

  public shared ({ caller }) func createPost(content : PostContent, caption : ?Text, visibility : Visibility) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create posts");
    };

    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("You must have a profile to create posts") };
      case (?profile) {
        let effectiveVisibility = if (profile.visibility == #hidden) {
          #hidden;
        } else {
          visibility;
        };

        let post : Post = {
          id = Time.now().toText();
          author = caller;
          timestamp = Time.now();
          content;
          caption;
          visibility = effectiveVisibility;
        };

        posts.add(post);
      };
    };
  };

  public query ({ caller }) func getPosts(user : Principal) : async [Post] {
    let filterPosts = posts.filter(
      func(post) {
        if (post.author != user) {
          return false;
        };

        if (post.visibility == #hidden and not isApprovedFollower(caller, user)) {
          return false;
        };

        return true;
      }
    );
    filterPosts.toArray();
  };
};
