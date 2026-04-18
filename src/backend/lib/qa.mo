import Text "mo:core/Text";

module {

  // ---------------------------------------------------------------------------
  // IC Management Canister – HTTP outcalls interface
  // ---------------------------------------------------------------------------

  type HttpHeader = { name : Text; value : Text };

  type HttpRequestArgs = {
    url : Text;
    max_response_bytes : ?Nat64;
    method : { #get; #head; #post };
    headers : [HttpHeader];
    body : ?Blob;
    transform : ?{
      function : shared query ({ response : HttpRequestResult; context : Blob }) -> async HttpRequestResult;
      context : Blob;
    };
    is_replicated : ?Bool;
  };

  type HttpRequestResult = {
    status : Nat;
    headers : [HttpHeader];
    body : Blob;
  };

  // Actor alias for the management canister
  let IC = actor "aaaaa-aa" : actor {
    http_request : HttpRequestArgs -> async HttpRequestResult;
  };

  // ---------------------------------------------------------------------------
  // JSON helpers
  // ---------------------------------------------------------------------------

  /// Escape a plain text string so it is safe to embed inside a JSON string value.
  func escapeJson(s : Text) : Text {
    var result = s;
    result := result.replace(#char '\\', "\\\\");
    result := result.replace(#text "\"", "\\\"");
    result := result.replace(#char '\n', "\\n");
    result := result.replace(#char '\r', "\\r");
    result := result.replace(#char '\t', "\\t");
    result;
  };

  /// Extract the assistant message content from an OpenAI JSON response.
  /// Splits on `"content":"` and parses until the closing unescaped `"`.
  func extractContent(json : Text) : ?Text {
    let needle = "\"content\":\"";
    let parts = json.split(#text needle).toArray();
    if (parts.size() < 2) return null;

    let after = parts[1].toArray();
    var content = "";
    var j = 0;
    var escaped = false;
    var collecting = true;
    while (j < after.size() and collecting) {
      let c = after[j];
      if (escaped) {
        switch (c) {
          case 'n' { content := content # "\n" };
          case 'r' { content := content # "\r" };
          case 't' { content := content # "\t" };
          case ('\"') { content := content # "\"" };
          case '\\' { content := content # "\\" };
          case _ { content := content # Text.fromChar(c) };
        };
        escaped := false;
      } else if (c == '\\') {
        escaped := true;
      } else if (c == '\"') {
        collecting := false;
      } else {
        content := content # Text.fromChar(c);
      };
      j += 1;
    };

    if (collecting) null else ?content;
  };

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  /// Ask a gaming question via OpenAI GPT API.
  /// Premium users get a detailed, example-rich answer; free users get a concise 1-2 sentence reply.
  public func ask(question : Text, premiumUser : Bool, apiKey : Text) : async { #Ok : Text; #Err : Text } {
    let systemPrompt = "You are GamingGuide AI, an expert assistant that answers questions about video games including Roblox, Minecraft, Among Us, Valorant, Fortnite, and any other games. Provide accurate, helpful, and friendly gaming advice.";

    let userPrompt = if (premiumUser) {
      "Please give a detailed answer with examples, tips, and step-by-step guidance for this gaming question: " # question;
    } else {
      "Give a brief 1-2 sentence answer to this gaming question: " # question;
    };

    let requestBody = "{\"model\":\"gpt-3.5-turbo\",\"messages\":[{\"role\":\"system\",\"content\":\"" # escapeJson(systemPrompt) # "\"},{\"role\":\"user\",\"content\":\"" # escapeJson(userPrompt) # "\"}],\"max_tokens\":" # (if premiumUser "800" else "150") # ",\"temperature\":0.7}";

    let httpArgs : HttpRequestArgs = {
      url = "https://api.openai.com/v1/chat/completions";
      max_response_bytes = ?(if premiumUser 8192 else 2048);
      method = #post;
      headers = [
        { name = "Content-Type"; value = "application/json" },
        { name = "Authorization"; value = "Bearer " # apiKey },
      ];
      body = ?requestBody.encodeUtf8();
      transform = null;
      is_replicated = ?false;
    };

    try {
      let response = await IC.http_request(httpArgs);

      if (response.status < 200 or response.status >= 300) {
        return #Err("AI service returned status " # response.status.toText());
      };

      switch (response.body.decodeUtf8()) {
        case null { #Err("Failed to decode AI response") };
        case (?responseText) {
          switch (extractContent(responseText)) {
            case null { #Err("Could not parse AI response") };
            case (?answer) { #Ok(answer) };
          };
        };
      };
    } catch (_) {
      #Err("Failed to reach AI service. Please try again.");
    };
  };
};
