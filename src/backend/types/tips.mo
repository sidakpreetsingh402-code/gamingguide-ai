module {
  public type Difficulty = { #Easy; #Medium; #Hard };

  public type Tip = {
    id : Text;
    gameId : Text;
    title : Text;
    description : Text;
    aiSummary : Text;
    difficulty : Difficulty;
    tags : [Text];
    createdAt : Int;
    var triedCount : Nat;
  };

  // Shared (immutable) version for API boundary
  public type TipPublic = {
    id : Text;
    gameId : Text;
    title : Text;
    description : Text;
    aiSummary : Text;
    difficulty : Difficulty;
    tags : [Text];
    createdAt : Int;
    triedCount : Nat;
  };
};
