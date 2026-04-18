import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/upgrade";

module {
  /// Check if a principal key has premium status
  public func isPremium(premiumUsers : Map.Map<Text, Types.UpgradeStatus>, principalKey : Text) : Bool {
    switch (premiumUsers.get(principalKey)) {
      case (?status) status.isPremium;
      case null false;
    };
  };

  /// Set premium status for a principal key
  public func setPremium(premiumUsers : Map.Map<Text, Types.UpgradeStatus>, principalKey : Text, status : Bool) {
    let record : Types.UpgradeStatus = {
      principalKey;
      isPremium = status;
      upgradedAt = Time.now();
    };
    premiumUsers.add(principalKey, record);
  };
};
