import Map "mo:core/Map";
import Types "../types/upgrade";
import UpgradeLib "../lib/upgrade";

mixin (premiumUsers : Map.Map<Text, Types.UpgradeStatus>) {

  /// Returns true if the calling principal has premium status.
  /// Anonymous users are identified by their anonymous principal.
  public shared query ({ caller }) func isPremium() : async Bool {
    UpgradeLib.isPremium(premiumUsers, caller.toText());
  };

  /// Sets premium status for a given principal key.
  /// Called by the Stripe webhook handler after successful payment confirmation.
  /// principalKey: the principal text of the user who completed checkout.
  public func setPremiumStatus(principalKey : Text, status : Bool) : async () {
    UpgradeLib.setPremium(premiumUsers, principalKey, status);
  };

  /// Returns the caller's principal as text so the frontend can pass it to
  /// Stripe checkout metadata and later call setPremiumStatus from the webhook.
  public shared query ({ caller }) func getCallerPrincipal() : async Text {
    caller.toText();
  };
};
