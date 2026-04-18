import List "mo:core/List";
import Map "mo:core/Map";
import Types "types/tips";
import UpgradeTypes "types/upgrade";
import TipsLib "lib/tips";
import TipsApi "mixins/tips-api";
import UpgradeApi "mixins/upgrade-api";
import QaApi "mixins/qa-api";

actor {
  let tips = List.empty<Types.Tip>();
  let premiumUsers = Map.empty<Text, UpgradeTypes.UpgradeStatus>();
  let apiKeyRef = { var key : Text = "OPENAI_API_KEY_PLACEHOLDER" };

  // Seed sample content on first deploy (when tips store is empty)
  if (tips.isEmpty()) {
    TipsLib.seedSampleContent(tips);
  };

  include TipsApi(tips);
  include UpgradeApi(premiumUsers);
  include QaApi(apiKeyRef);
};
