import QALib "../lib/qa";

mixin (apiKeyRef : { var key : Text }) {

  /// Ask a gaming question and get an AI-generated answer.
  /// Premium users receive a detailed answer with examples; free users get a concise 1-2 sentence reply.
  /// Returns Ok(answer) on success or Err(errorMessage) on failure.
  public func askQuestion(question : Text, isPremiumUser : Bool) : async { #Ok : Text; #Err : Text } {
    await QALib.ask(question, isPremiumUser, apiKeyRef.key);
  };

  /// Update the OpenAI API key. Should be called once after deploy with your actual key.
  public shared func setApiKey(key : Text) : async () {
    apiKeyRef.key := key;
  };
};
