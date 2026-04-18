import List "mo:core/List";
import Types "../types/tips";
import TipsLib "../lib/tips";

mixin (tips : List.List<Types.Tip>) {

  /// Return all tips
  public query func listTips() : async [Types.TipPublic] {
    TipsLib.listAll(tips);
  };

  /// Return tips for a specific game (case-insensitive)
  public query func getTipsByGame(gameId : Text) : async [Types.TipPublic] {
    TipsLib.listByGame(tips, gameId);
  };

  /// Full-text search across title and description
  public query func searchTips(queryText : Text) : async [Types.TipPublic] {
    TipsLib.search(tips, queryText);
  };

  /// Combined game filter + text search
  public query func searchTipsByGame(gameId : Text, queryText : Text) : async [Types.TipPublic] {
    TipsLib.searchByGame(tips, gameId, queryText);
  };

  /// Get a single tip by id
  public query func getTip(id : Text) : async ?Types.TipPublic {
    TipsLib.getById(tips, id);
  };

  /// Increment the triedCount community metric for a tip; returns true if tip was found
  public func markTipTried(id : Text) : async Bool {
    TipsLib.incrementTried(tips, id);
  };
};
