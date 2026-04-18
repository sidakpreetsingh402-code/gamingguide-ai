import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/tips";

module {
  public type Tip = Types.Tip;
  public type TipPublic = Types.TipPublic;
  public type Difficulty = Types.Difficulty;

  /// Convert internal mutable Tip to shared TipPublic for API boundary
  public func toPublic(tip : Tip) : TipPublic {
    {
      id = tip.id;
      gameId = tip.gameId;
      title = tip.title;
      description = tip.description;
      aiSummary = tip.aiSummary;
      difficulty = tip.difficulty;
      tags = tip.tags;
      createdAt = tip.createdAt;
      triedCount = tip.triedCount;
    };
  };

  /// Get all tips as TipPublic
  public func listAll(tips : List.List<Tip>) : [TipPublic] {
    tips.map<Tip, TipPublic>(toPublic).toArray();
  };

  /// Get tips filtered by gameId (case-insensitive)
  public func listByGame(tips : List.List<Tip>, gameId : Text) : [TipPublic] {
    let lower = gameId.toLower();
    tips.filter(func(tip) { tip.gameId.toLower() == lower }).map<Tip, TipPublic>(toPublic).toArray();
  };

  /// Search tips by text query (case-insensitive substring match in title or description)
  public func search(tips : List.List<Tip>, queryText : Text) : [TipPublic] {
    let lower = queryText.toLower();
    tips.filter(func(tip) {
      tip.title.toLower().contains(#text lower) or
      tip.description.toLower().contains(#text lower)
    }).map<Tip, TipPublic>(toPublic).toArray();
  };

  /// Search tips filtered by game and text query combined
  public func searchByGame(tips : List.List<Tip>, gameId : Text, queryText : Text) : [TipPublic] {
    let lowerGame = gameId.toLower();
    let lowerQuery = queryText.toLower();
    tips.filter(func(tip) {
      tip.gameId.toLower() == lowerGame and (
        tip.title.toLower().contains(#text lowerQuery) or
        tip.description.toLower().contains(#text lowerQuery)
      )
    }).map<Tip, TipPublic>(toPublic).toArray();
  };

  /// Get a single tip by id
  public func getById(tips : List.List<Tip>, id : Text) : ?TipPublic {
    switch (tips.find(func(tip) { tip.id == id })) {
      case (?tip) ?toPublic(tip);
      case null null;
    };
  };

  /// Increment triedCount on a tip by id; returns true if tip was found
  public func incrementTried(tips : List.List<Tip>, id : Text) : Bool {
    var found = false;
    tips.mapInPlace(func(tip) {
      if (tip.id == id) {
        found := true;
        tip.triedCount += 1;
        tip;
      } else {
        tip;
      }
    });
    found;
  };

  /// Seed sample content: 30 tips across 5 games (6 per game)
  public func seedSampleContent(tips : List.List<Tip>) {
    let now = Time.now();

    // Roblox tips
    tips.add({
      id = "roblox-1";
      gameId = "roblox";
      title = "Master the Double Jump";
      description = "In many Roblox games, you can double jump by pressing the spacebar twice quickly. This lets you reach higher platforms and avoid obstacles. Some games have a dedicated double jump ability that can be upgraded for even greater height.";
      aiSummary = "Press spacebar twice for a double jump — great for reaching elevated platforms and dodging hazards.";
      difficulty = #Easy;
      tags = ["movement", "jumping", "platforming"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "roblox-2";
      gameId = "roblox";
      title = "Earn Robux Without Spending Real Money";
      description = "Join the Roblox Developer Exchange (DevEx) program by creating popular games or items. Players with a Roblox Premium membership can sell game passes, developer products, and avatar items on the marketplace to accumulate Robux over time.";
      aiSummary = "Create games or items and join DevEx to earn Robux — no cash required with Premium.";
      difficulty = #Medium;
      tags = ["economy", "robux", "earning"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "roblox-3";
      gameId = "roblox";
      title = "Use the Shift Lock for Better Aim";
      description = "Enable Shift Lock in settings to lock your camera behind your character in a third-person shooter perspective. This gives you much better precision when aiming at enemies in combat-based games. Press Shift while playing to toggle this on and off.";
      aiSummary = "Toggle Shift Lock for third-person aim precision in combat games.";
      difficulty = #Easy;
      tags = ["combat", "aiming", "camera"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "roblox-4";
      gameId = "roblox";
      title = "Scripting Basics: Variables and Events";
      description = "Start scripting with LocalScripts for client-side UI and Scripts for server logic. Use RemoteEvents to communicate between server and client safely. Always validate on the server — never trust client input alone. The BindableEvent is useful for module-to-module communication within the same side.";
      aiSummary = "Use LocalScripts for UI, Scripts for server logic, and RemoteEvents for safe client-server communication.";
      difficulty = #Hard;
      tags = ["scripting", "development", "lua"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "roblox-5";
      gameId = "roblox";
      title = "Collect Daily Login Rewards";
      description = "Many popular Roblox games reward players who log in every day with coins, items, or boosts. Streak bonuses often multiply rewards the longer you keep your streak alive. Even a short daily visit can build up significant in-game wealth over weeks.";
      aiSummary = "Log in daily for streak bonuses — cumulative rewards grow significantly over time.";
      difficulty = #Easy;
      tags = ["rewards", "daily", "progression"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "roblox-6";
      gameId = "roblox";
      title = "Optimize Your Avatar for Speed Games";
      description = "In speed-based games, your avatar's body shape can affect hitboxes and collision detection. Using a smaller avatar or the default R6 rig instead of R15 can give slight movement advantages in some games. Always check which rig a game supports before customizing.";
      aiSummary = "Smaller avatars and R6 rigs can offer hitbox and speed advantages in competitive games.";
      difficulty = #Medium;
      tags = ["avatar", "optimization", "competitive"];
      createdAt = now;
      var triedCount = 0;
    });

    // Minecraft tips
    tips.add({
      id = "minecraft-1";
      gameId = "minecraft";
      title = "Never Dig Straight Down";
      description = "Digging straight down is one of the most dangerous things you can do in Minecraft. You could fall into lava, a cave, or even the void. Instead, dig in a staircase or zig-zag pattern. Always keep a bucket of water handy to neutralize unexpected lava encounters.";
      aiSummary = "Dig in a staircase pattern — going straight down risks lava and fatal drops.";
      difficulty = #Easy;
      tags = ["mining", "safety", "survival"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "minecraft-2";
      gameId = "minecraft";
      title = "Use Fortune III for Maximum Ore Drops";
      description = "Enchanting your pickaxe with Fortune III dramatically increases the number of drops from ores like diamonds, emeralds, and lapis lazuli. Combined with mining at the right Y-level (Y=-58 for diamonds in 1.18+), you can multiply your ore income significantly.";
      aiSummary = "Fortune III pickaxe at Y=-58 maximizes diamond drops in modern versions.";
      difficulty = #Medium;
      tags = ["enchanting", "mining", "diamonds"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "minecraft-3";
      gameId = "minecraft";
      title = "Build an Automatic Farm Early";
      description = "A simple water-based wheat or carrot farm can be made very early in the game. Plant crops in rows of 8, place water in the center, and use a hoe to till the soil. Once you add a chest and hopper beneath, you'll have a passive food supply that frees up time for exploration.";
      aiSummary = "Build a water + hopper farm early for passive food and free up exploration time.";
      difficulty = #Easy;
      tags = ["farming", "automation", "food"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "minecraft-4";
      gameId = "minecraft";
      title = "Nether Highway System for Fast Travel";
      description = "Every block traveled in the Nether equals 8 blocks in the Overworld. Build a flat highway at Y=120 in the Nether using obsidian or netherrack, then connect your base and key locations with portals. Using a minecart system along the highway makes cross-continent travel nearly instant.";
      aiSummary = "Nether travel is 8x faster — build a Y=120 highway for near-instant base connections.";
      difficulty = #Hard;
      tags = ["nether", "travel", "infrastructure"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "minecraft-5";
      gameId = "minecraft";
      title = "Tame Wolves for Combat Allies";
      description = "Wolves are found in forest and taiga biomes. Feed them bones to tame them — you'll need several. Tamed wolves follow you, attack enemies that attack you, and can be commanded to sit or follow. A pack of five or more wolves makes most overworld combat trivially easy.";
      aiSummary = "Feed bones to wolves in forests to tame them — a pack makes combat much easier.";
      difficulty = #Easy;
      tags = ["wolves", "pets", "combat"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "minecraft-6";
      gameId = "minecraft";
      title = "Raid Farming for Max Loot";
      description = "Trigger a raid by entering a village with the Bad Omen effect (obtained by killing a Pillager captain). Survive all waves and you get the Hero of the Village effect, giving massive discounts at all village trades. Combined with a cured villager merchant, you can get diamond gear for single emeralds.";
      aiSummary = "Trigger raids for Hero of the Village buff — unlock massive trade discounts on diamond gear.";
      difficulty = #Hard;
      tags = ["raids", "trading", "loot"];
      createdAt = now;
      var triedCount = 0;
    });

    // Among Us tips
    tips.add({
      id = "amongus-1";
      gameId = "amongus";
      title = "Use Vents Strategically as Impostor";
      description = "Vents are your fastest movement tool as an Impostor, but exiting a vent while a crewmate is watching will immediately expose you. Always check nearby rooms before venting. The vent network map varies by ship — memorize routes on Polus and The Skeld where vents connect across long distances.";
      aiSummary = "Vent when no crewmates are watching — memorize vent routes to enable surprise repositioning.";
      difficulty = #Medium;
      tags = ["impostor", "venting", "movement"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "amongus-2";
      gameId = "amongus";
      title = "Always Have an Alibi Ready";
      description = "As Impostor, mentally track which crewmates saw you doing fake tasks and when. If accused, reference your alibi immediately with specific room names and timing. Vague defenses like 'I was just walking around' are far less convincing than 'I was in Electrical doing wires right before the body was found in Cafeteria.'";
      aiSummary = "Track who saw you and where — specific alibis beat vague defenses every time.";
      difficulty = #Medium;
      tags = ["impostor", "strategy", "deception"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "amongus-3";
      gameId = "amongus";
      title = "Report Bodies Immediately as Crewmate";
      description = "If you find a body, report it right away unless you're alone with a suspicious player — they might frame you. When reporting, note where the body was, what you were doing just before, and who you last saw near the area. First reporter always gets questioned, so have your story clear.";
      aiSummary = "Report bodies fast with a prepared account — where you were and who you last saw nearby.";
      difficulty = #Easy;
      tags = ["crewmate", "reporting", "strategy"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "amongus-4";
      gameId = "amongus";
      title = "Watch the Task Bar for Deduction";
      description = "The task completion bar fills up as crewmates finish real tasks. If the bar doesn't move after someone 'completes' a task, they're likely the Impostor. Keep this in mind during meetings. Some tasks like Medbay Scan are visible animations — asking others to 'prove' they scanned is a reliable tell.";
      aiSummary = "Monitor the task bar — no movement after a 'completed' task is a key Impostor tell.";
      difficulty = #Hard;
      tags = ["deduction", "tasks", "crewmate"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "amongus-5";
      gameId = "amongus";
      title = "Sabotage Lights to Create Kill Opportunities";
      description = "As Impostor, sabotaging the lights reduces crew visibility to a tiny range, making it nearly impossible for them to see you kill. Pair this with a kill in a busy area — panic during the repair creates the perfect cover. Always have a position explanation ready for when lights come back on.";
      aiSummary = "Lights sabotage blinds crew — kill during chaos and prepare a position alibi for when lights restore.";
      difficulty = #Hard;
      tags = ["impostor", "sabotage", "strategy"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "amongus-6";
      gameId = "amongus";
      title = "Stack-Kill on Spawn";
      description = "At round start, everyone spawns in Cafeteria. As Impostor, wait for crewmates to stack up before spreading out. A quick kill in the stack and immediate report of the body blames someone else who was nearby. This advanced technique requires practice to execute without looking suspicious.";
      aiSummary = "Kill in the spawn stack and self-report to misdirect suspicion — a high-risk, high-reward technique.";
      difficulty = #Hard;
      tags = ["impostor", "advanced", "spawn"];
      createdAt = now;
      var triedCount = 0;
    });

    // Valorant tips
    tips.add({
      id = "valorant-1";
      gameId = "valorant";
      title = "Master Crosshair Placement";
      description = "Always keep your crosshair at head height and pre-aimed at corners where enemies might appear. The goal is to minimize the distance your mouse needs to travel to get a headshot. Practice by keeping your crosshair at head level while walking — most kills should require only micro-adjustments.";
      aiSummary = "Keep crosshair at head height pre-aimed at corners — kills should need only micro-adjustments.";
      difficulty = #Medium;
      tags = ["aim", "crosshair", "fundamentals"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "valorant-2";
      gameId = "valorant";
      title = "Buy Economy Matters More Than Mechanical Skill";
      description = "Coordinating buys with your team significantly affects win rate. After losing pistol, do a full save (don't buy) unless you can afford a rifle AND utility. Forcing when two teammates are saving wastes credits and gives the enemy free guns. Learn the 'save, eco, buy' cycle to stay competitive across the full match.";
      aiSummary = "Coordinate team buys — full save after pistol loss beats half-forcing and gifting the enemy guns.";
      difficulty = #Medium;
      tags = ["economy", "strategy", "teamwork"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "valorant-3";
      gameId = "valorant";
      title = "Counter-Strafing for Accurate Shots";
      description = "In Valorant, you must be fully stopped to shoot accurately. Tap the opposite direction key to cancel your momentum before firing — this is called counter-strafing. Practice the A-D-shoot rhythm in deathmatch until it's muscle memory. Players who master this move and stop faster win most duels.";
      aiSummary = "Tap opposite direction key before shooting — stop faster than opponents to win duels.";
      difficulty = #Hard;
      tags = ["movement", "aim", "mechanics"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "valorant-4";
      gameId = "valorant";
      title = "Use Agent Utility to Create Advantage";
      description = "Abilities aren't just for killing — they create information or deny space. Sova's Recon Bolt reveals enemy positions before a push. Sage's Slow Orb controls chokepoints. Omen's Paranoia blinds defenders. Learning even two or three standard lineups per agent per map dramatically increases your utility impact.";
      aiSummary = "Use abilities for information and space denial — learn 2-3 utility lineups per map per agent.";
      difficulty = #Medium;
      tags = ["abilities", "utility", "agent"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "valorant-5";
      gameId = "valorant";
      title = "Callout Precision Wins Rounds";
      description = "Use map-specific callout names when communicating enemy positions. 'A Long' and 'A Short' mean very different things — vague calls like 'he's over there' lose fights. Learn the standard callout vocabulary for your two or three most-played maps. Clear callouts often matter more than mechanical aim in ranked play.";
      aiSummary = "Learn precise map callouts — clear communication outweighs aim in most ranked games.";
      difficulty = #Easy;
      tags = ["communication", "callouts", "teamwork"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "valorant-6";
      gameId = "valorant";
      title = "Peek Duels with Jiggle Peeking";
      description = "Jiggle peek by quickly tapping left/right to expose your hitbox briefly without fully committing. This forces the enemy to react and can bait shots, revealing their position via sound. Advanced players combine this with counter-strafing to get accurate shots while denying the enemy a static target to aim at.";
      aiSummary = "Quick jiggle peeks bait enemy shots and reveal positions — combine with counter-strafing for safe duels.";
      difficulty = #Hard;
      tags = ["movement", "peeking", "dueling"];
      createdAt = now;
      var triedCount = 0;
    });

    // Fortnite tips
    tips.add({
      id = "fortnite-1";
      gameId = "fortnite";
      title = "Always Land Away from the Bus Path";
      description = "The most contested drops are directly under the battle bus path. Landing further away gives you more time to loot uncontested, find a weapon before engaging, and build resources. Once you're geared up, you can rotate in and fight on your own terms rather than scrambling for the first gun you see.";
      aiSummary = "Drop far from the bus path to loot freely — engage enemies on your terms, not theirs.";
      difficulty = #Easy;
      tags = ["landing", "loot", "strategy"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "fortnite-2";
      gameId = "fortnite";
      title = "Build Ramps for High Ground Advantage";
      description = "High ground control is crucial in Fortnite — players above you have better angles and deal more damage. Build a ramp upward immediately when taking fire from ground level. 90-degree turns while building ramps (the 'Fortnite 90') let you gain altitude quickly. Practice this in Team Rumble where respawns are unlimited.";
      aiSummary = "Rush high ground with ramps immediately when in a fight — 90s in Team Rumble for practice.";
      difficulty = #Medium;
      tags = ["building", "high-ground", "combat"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "fortnite-3";
      gameId = "fortnite";
      title = "Edit Peek for Safe Shots";
      description = "Build a wall in front of you and edit a corner piece to create a small opening. This lets you shoot through the gap while most of your hitbox remains protected. Reset the edit immediately after shooting to close the gap. This advanced technique is called 'edit peeking' and is the foundation of top-level Fortnite combat.";
      aiSummary = "Edit wall corners to shoot through small gaps — reset immediately after each shot.";
      difficulty = #Hard;
      tags = ["building", "editing", "combat"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "fortnite-4";
      gameId = "fortnite";
      title = "Storm Management: Rotate Early";
      description = "The storm deals increasing damage per tick as the game progresses. In late game, a few ticks can down you even with full shields. Always know the next storm circle and start moving before it closes. Position yourself at the edge of the safe zone facing the storm so late rotators have to fight through you to get in.";
      aiSummary = "Rotate early to position facing the storm — late arrivals must fight through you to reach safety.";
      difficulty = #Medium;
      tags = ["storm", "positioning", "rotation"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "fortnite-5";
      gameId = "fortnite";
      title = "Harvest Materials Before Every Fight";
      description = "Before engaging a visible opponent, quickly harvest 200+ of each material from nearby trees, rocks, and cars. Running into a fight with 50 wood means your structures get destroyed in seconds. A quick 30-second harvest session gives you enough material to build defensively for most encounters.";
      aiSummary = "Harvest 200+ of each material before fights — thin resource pools collapse under pressure.";
      difficulty = #Easy;
      tags = ["materials", "building", "preparation"];
      createdAt = now;
      var triedCount = 0;
    });

    tips.add({
      id = "fortnite-6";
      gameId = "fortnite";
      title = "Box Fighting Fundamentals";
      description = "Box fighting is building a 1x1 structure around yourself during close-range combat. Build four walls and a ramp to create a protected box, then edit floors and walls to peek at enemies. Controlling the box means controlling the fight. The player who resets their edits faster and thinks ahead wins the box fight almost every time.";
      aiSummary = "Build a 1x1 box in close range, edit to peek, and reset fast — box control wins close fights.";
      difficulty = #Hard;
      tags = ["building", "box-fighting", "close-range"];
      createdAt = now;
      var triedCount = 0;
    });
  };
};
