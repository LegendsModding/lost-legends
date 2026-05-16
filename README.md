# Minecraft Legends: Lost Legends Repository

Welcome to the official local repository for the Minecraft Legends: Lost Legends challenges. This repository is maintained by the Legends Modding organization and serves as a comprehensive archive and development hub for all past monthly Lost Legends challenges originally released for Minecraft Legends.

## 🌟 Project Overview

Minecraft Legends was a real-time strategy action game developed by Mojang Studios and Blackbird Interactive. The "Lost Legends" were a series of free monthly challenges that offered unique gameplay scenarios, new units, and exciting twists to the core game experience. This repository aims to preserve these challenges, provide a platform for community contributions, and potentially serve as a foundation for future modding efforts.

## 🚀 Getting Started

This repository contains the raw behavior packs (BP) and resource packs (RP) for each Lost Legend. To utilize these in Minecraft Legends (if the game were still actively supported or for archival/modding purposes):

1. **Clone this repository:**

    ```bash
    git clone [REPOSITORY_URL] # (Once remote is set up)
    ```

2. **Navigate to the `lost-legends` directory:**

    ```bash
    cd lost-legends
    ```

3. **Explore the `bp` and `rp` folders:** Each subfolder within `bp` and `rp` corresponds to a specific Lost Legend challenge.

    * `bp/`: Contains the behavior packs, defining game logic, entities, and behaviors.
    * `rp/`: Contains the resource packs, defining textures, models, sounds, and UI elements.

## 🕵️ Analyzing the Lost Legends

To accurately verify and understand the mechanics of a specific Lost Legend, follow these analysis steps:

1. **Review the Documentation:** Start by reading the specific `lost_legend_XX.md` file in the `docs/` directory to understand the intended gameplay, mechanics, and objectives.
2. **Inspect the Behavior Pack (`bp/`):**
    * Examine `manifest.json` for dependencies and basic information.
    * Analyze `scripts_bsharp20/lost_legend_XX_main.js` and related scripts to understand the core logic, timers, and wave progression.
    * Review `entities/` for custom mob behaviors, stats, and boss mechanics.
    * Check `buildables/` for player and enemy structure definitions and costs.
3. **Inspect the Resource Pack (`rp/`):**
    * Examine `services/hud_text_messages.json` to understand the flow of information to the player.
    * Review `texts/en_US.lang` for localized strings and narrative elements.
    * Analyze `game_rules/` and `custom_game_rules/` to identify any specific gameplay modifications.
4. **Cross-Reference:** Compare the findings from the codebase against the documentation to ensure technical accuracy and identify any discrepancies.

## 🗺️ Repository Structure

```
lost-legends/
├── .github/                  # GitHub-specific configurations (issue templates, PR templates)
├── bp/                       # Behavior Packs for each Lost Legend
│   ├── lost_legend_01_bp/
│   ├── lost_legend_02_bp/
│   └── ...
├── rp/                       # Resource Packs for each Lost Legend
│   ├── lost_legend_01_rp/
│   ├── lost_legend_02_rp/
│   └── ...
├── .gitignore                # Specifies intentionally untracked files to ignore
├── README.md                 # This file - project overview and guide
├── LICENSE                   # Licensing information for the project
├── CONTRIBUTING.md           # Guidelines for contributing to this project
├── CODE_OF_CONDUCT.md        # Code of Conduct for community interaction
├── SECURITY.md               # Security policy and reporting guidelines
├── CHANGELOG.md              # Records of significant changes to the repository itself
├── SUPPORT.md                # Guidelines for getting support
└── CITATION.cff              # Citation information for this project
```

## 🤝 Contributing

We welcome contributions from the community! Whether it's bug fixes, documentation improvements, or new features related to the Lost Legends, your help is appreciated. Please refer to our [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## ⚖️ License

This project is licensed under the [MIT License](LICENSE). See the `LICENSE` file for more details.

## 🔒 Security

If you discover any security vulnerabilities, please report them responsibly by following the guidelines in [SECURITY.md](SECURITY.md).

## ❓ Support

For questions, issues, or general support, please refer to our [SUPPORT.md](SUPPORT.md).

## ✨ Acknowledgements

Special thanks to Mojang Studios and Blackbird Interactive for creating Minecraft Legends and the engaging Lost Legends challenges. This repository is a community effort to preserve and celebrate their work.

---

*This repository is maintained by the Legends Modding organization.*

### Detailed Analysis Workflow

1. **Locate the Game Rules:** Check `rp/lost_legend_XX_rp/game_rules/game_rules_llX.json` and `custom_game_rules_llX.json`. These dictate fundamental deviations from the base game (e.g., is the map disabled? Are roaming mobs turned off?).
2. **Find the Entry Point:** Open `bp/lost_legend_XX_bp/scripts_bsharp20/lost_legend_XX_main.js`. Look for `SNIPPET_InheritsFromGameMode`. This is the bootstrap function.
3. **Trace Timers and State:** Follow `LISTENFOR_Timer` and `LISTENFOR_LocalTimer` blocks to map out the exact sequence of events, win/loss triggers, and audio stingers.
4. **Examine JSON Entities:** If a boss or unique unit is mentioned, locate its file in `bp/lost_legend_XX_bp/entities/`. Examine `badger:health`, `badger:targeting`, and `badger:damage_receiver` to understand exact numerical stats.
5. **Review Localization:** Use `rp/lost_legend_XX_rp/texts/en_US.lang` to match internal identifiers (like HUD message keys) with the actual text the player sees, confirming objective goals and reward names.
