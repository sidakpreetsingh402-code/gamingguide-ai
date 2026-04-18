module {
  /// Represents the premium status record for a user identified by principal text key
  public type UpgradeStatus = {
    principalKey : Text;
    isPremium : Bool;
    upgradedAt : Int;
  };
};
