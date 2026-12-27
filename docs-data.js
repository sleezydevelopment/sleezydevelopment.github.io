// sleezy-docs/assets/docs-data.js
window.SLEEZY_DOCS_DATA = {
  "brand": {
    "name": "Sleezy Development",
    "storeUrl": "https://sleezy-development.tebex.io/",
    "discordUrl": "https://discord.com/invite/sleezydevelopment",
    "githubUrl": "https://github.com/sleezydevelopment"
  },
  "categories": [
    {
      "id": "core",
      "name": "Core & Server Systems",
      "description": "Admin suites, multicharacter, loading screens, chat, tickets, UI themes, and optimization utilities.",
      "scripts": [
        {
          "slug": "sleezy_admin",
          "resource": "sleezy_admin",
          "name": "Advanced Admin Menu",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Full-featured staff management suite with live player actions, offline lookup, freecam/noclip, vehicle tuning, entity inspection, live map, and Discord role synchronization.",
          "features": [
            "Live and offline player administration with audit logging",
            "Freecam, noclip, spectate, and real-time vehicle customizer",
            "Interactive live server map, entity inspector, and built-in ticket viewer",
            "Granular ACE and Discord role permission groups"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Auto-detects qbx_core, qb-core, or es_extended."
            },
            {
              "key": "Config.Permissions",
              "desc": "Maps staff tiers to ACE permissions and Discord roles."
            },
            {
              "key": "Config.Keybind",
              "desc": "Default keybind and command to open the admin panel."
            },
            {
              "key": "Config.Logging",
              "desc": "Configure staff action audit logs and webhook routing."
            }
          ],
          "commands": [
            {
              "cmd": "/admin",
              "desc": "Opens the Sleezy Admin staff menu (permission gated)."
            }
          ],
          "notes": []
        },
        {
          "slug": "sleezy_admincenter",
          "resource": "sleezy_admincenter",
          "name": "Advanced Admin Center",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Centralized staff workspace for monitoring server status, quick moderation tools, announcements, and staff notes.",
          "features": [
            "Unified moderation dashboard with clean dark NUI",
            "Quick teleport, announce, and player lookup workflows",
            "Configurable role-based access levels via ACE or framework groups"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_multicharacter",
          "resource": "sleezy_multicharacter",
          "name": "Advanced Multicharacter",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Classic and cinematic 3D ped character selector with configurable slot limits, poses, and collision-guarded spawn handoff.",
          "features": [
            "Smooth 3D character podium camera with idle poses and previews",
            "Configurable character slots per player or Discord role",
            "Collision-guarded spawn handoff to eliminate grey-screen or under-map spawns",
            "Seamless integration with illenium-appearance and custom spawn selectors"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.MaxCharacters",
              "desc": "Default character slot count per license."
            },
            {
              "key": "Config.DefaultSpawn",
              "desc": "Fallback vector4 spawn coordinates for new characters."
            },
            {
              "key": "Config.EnableSkySwitch",
              "desc": "Recommended false for instant fade-in without sky camera stalls."
            },
            {
              "key": "Config.Appearance",
              "desc": "Appearance/clothing resource bridge selection."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_loadingscreen",
          "resource": "sleezy_loadingscreen",
          "name": "Advanced Custom Loading Screen",
          "version": "3.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "High-FPS FiveM loading screen featuring configurable minimum display duration, manual shutdown handoff, media playlists, and an interactive City Guide.",
          "features": [
            "Uses loadscreen_manual_shutdown so your loading screen never cuts off prematurely",
            "Configurable minimum display duration, fade timing, and safety max timeout",
            "Built-in music player, news/rules cards, and CEF-safe transparent rendering",
            "Exports FinishLoading() for clean handoff to multicharacter scripts"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.MinDisplaySeconds",
              "desc": "Minimum seconds the loading screen remains visible before fading out."
            },
            {
              "key": "Config.FadeOutMs",
              "desc": "Smooth fade-out transition duration in milliseconds."
            },
            {
              "key": "Config.ForceCloseMaxSeconds",
              "desc": "Safety cap ensuring players never stall on the loading screen."
            },
            {
              "key": "Config.Media",
              "desc": "Background video/image slides, music tracks, and City Guide cards."
            }
          ],
          "commands": [],
          "notes": [
            {
              "kind": "success",
              "title": "Extending Display Duration",
              "body": "Increase Config.MinDisplaySeconds in config.lua (for example 10 or 15 seconds) and restart the server. Multicharacter scripts can also call exports[\"sleezy_loadingscreen\"]:FinishLoading() when ready."
            }
          ]
        },
        {
          "slug": "sleezy_chat",
          "resource": "sleezy_chat",
          "name": "Advanced Chat System",
          "version": "1.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Drop-in standalone replacement for the default FiveM chat resource with category-specific message styling, 3D overhead indicators, and KVP user preferences.",
          "features": [
            "Full drop-in replacement (provide \"chat\") compatible with all framework commands",
            "Category-specific colors and backgrounds including distinct deep-red /do styling",
            "Optional 3D overhead /me and /do display with proximity scoping",
            "Client KVP persistence for chat position, scale, and fade timers"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (replaces default chat)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Categories",
              "desc": "Define custom chat channels, badges, text colors, and background colors."
            },
            {
              "key": "Config.Overhead3D",
              "desc": "Toggle 3D world text for /me and /do commands and set draw distance."
            },
            {
              "key": "Config.StaffPrefixes",
              "desc": "Configure ACE-based staff tags and broadcast channels."
            }
          ],
          "commands": [
            {
              "cmd": "/me [action]",
              "desc": "Local roleplay action message with styled category badge."
            },
            {
              "cmd": "/do [description]",
              "desc": "Roleplay environment cue styled with deep-red background."
            },
            {
              "cmd": "/ooc [message]",
              "desc": "Out-of-character chat (configurable range or global)."
            }
          ],
          "notes": [
            {
              "kind": "warning",
              "title": "Disable Default Chat",
              "body": "Stop or remove the default cfx-server-data \"chat\" resource from server.cfg before starting sleezy_chat."
            }
          ]
        },
        {
          "slug": "sleezy_tutorial",
          "resource": "sleezy_tutorial",
          "name": "Tutorial & Onboarding System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Guided new-player onboarding flow with interactive checkpoints, city highlights, and starter objectives.",
          "features": [
            "Step-by-step guided tour for first-time characters",
            "Optional starter milestone rewards on completion",
            "Fully configurable checkpoints, text cards, and camera angles"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_report",
          "resource": "sleezy_report",
          "name": "Advanced Report & Ticket System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "In-game player support and staff ticket console with live chat, quick teleport/heal actions, and read-only inventory inspection.",
          "features": [
            "Real-time player-to-staff ticket chat directly inside FiveM",
            "Staff queue filters, claim/resolve workflow, and Discord transcript logs",
            "Built-in quick actions (bring, goto, revive adapter, read-only inventory view)"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Command",
              "desc": "Command players use to submit a support report (default /report)."
            },
            {
              "key": "Config.StaffPermissions",
              "desc": "ACE or job groups allowed to view and manage tickets."
            },
            {
              "key": "Config.MedicalAdapter",
              "desc": "Auto-detects your ambulance resource for staff revive actions."
            }
          ],
          "commands": [
            {
              "cmd": "/report",
              "desc": "Opens the player report submission panel."
            },
            {
              "cmd": "/reports",
              "desc": "Opens the staff ticket queue."
            }
          ],
          "notes": []
        },
        {
          "slug": "sleezy_pausemenu",
          "resource": "sleezy_pausemenu",
          "name": "Pause Menu Header & Recolor",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Customizes the GTA V pause menu header branding, color theme, and server info tiles with zero FPS overhead.",
          "features": [
            "Custom server title, Discord/website header tags, and live player counters",
            "Clean hex accent recoloring for native pause menu panels",
            "Lightweight client-only configuration via config.lua"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_oxinventory_redesign",
          "resource": "sleezy_oxinventory_redesign",
          "name": "Advanced ox_inventory Redesign",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Modern dark-glass visual overhaul for ox_inventory featuring crisp typography, clean weight bars, and smooth hover states.",
          "features": [
            "Drop-in visual theme preserving 100% of native ox_inventory functionality",
            "High-contrast item grids, durability bars, and hotbar styling",
            "Zero impact on ox_inventory client/server performance"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory"
          ],
          "dependencies": [
            "ox_inventory"
          ],
          "configFile": "README.md",
          "configKeys": [
            {
              "key": "Theme Variables",
              "desc": "Adjust primary accent hex and glass opacity via CSS custom properties."
            }
          ],
          "commands": [],
          "notes": [
            {
              "kind": "info",
              "title": "Install Order",
              "body": "Follow the included README.md steps to apply the built web assets cleanly and restart ox_inventory."
            }
          ]
        },
        {
          "slug": "sleezy_oxtarget_redesign",
          "resource": "sleezy_oxtarget_redesign",
          "name": "Custom ox_target Redesign",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Sleek custom styling for the ox_target eye reticle and interaction option list.",
          "features": [
            "Crisp glowing reticle states for idle vs. active targets",
            "Smooth option reveal animations with high legibility",
            "Drop-in styling compatible with existing ox_target zones"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_target"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_oxinventory_logs",
          "resource": "sleezy_oxinventory_logs",
          "name": "Advanced ox_inventory Logs",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Detailed Discord webhook logging for ox_inventory transfers, drops, stash access, shop purchases, and crafting.",
          "features": [
            "Tracks player-to-player swaps, trunks, gloveboxes, and stashes",
            "Separates high-priority item alerts into dedicated channels",
            "Low-overhead server-side hooks with batching to avoid Discord rate limits"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory"
          ],
          "dependencies": [
            "ox_inventory"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_texturerecovery",
          "resource": "sleezy_texturerecovery",
          "name": "Texture Streaming Recovery",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Client utility that helps recover blurry textures and map streaming stalls without requiring a full reconnect.",
          "features": [
            "Lightweight texture budget refresh command and optional automatic monitor",
            "Configurable cooldown to prevent spam",
            "Works on any FiveM server with zero framework dependencies"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_collisionfixer",
          "resource": "sleezy_collisionfixer",
          "name": "Advanced Collision Fixer",
          "version": "2.9.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Zero-dependency in-game collision editor for resolving blocked MLO doorways, invisible walls, and stuck props with live server sync.",
          "features": [
            "Four precision placement/removal modes for staff",
            "Persists collision patches across restarts automatically",
            "Real-time sync to all connected players with zero FPS penalty"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Permission",
              "desc": "ACE permission required to open the collision editor."
            },
            {
              "key": "Config.SyncDistance",
              "desc": "Streaming radius for saved collision adjustments."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_aimdetect",
          "resource": "sleezy_aimdetect",
          "name": "Advanced Aim Detection & Clip Recorder",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Zero-dependency gameplay clip recorder and in-game admin evidence review panel with optional aim-alignment flagging and Discord webhooks.",
          "features": [
            "Captures short reviewable evidence clips for staff verification",
            "In-game admin review dashboard with timestamped alerts",
            "Configurable sensitivity thresholds and staff exemptions"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_events",
          "resource": "sleezy_events",
          "name": "Event Announcement System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Animated server-wide event announcement banner with optional countdown timer and sound cue.",
          "features": [
            "Clean animated top-of-screen NUI banner for city events",
            "Configurable duration, theme colors, and ACE permission restrictions",
            "Zero screen blocking so players keep full movement control"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        }
      ]
    },
    {
      "id": "jobs",
      "name": "Jobs, Garages & Economy",
      "description": "Emergency services, garages, career jobs, shops, Ice Box, and player-driven commerce.",
      "scripts": [
        {
          "slug": "sleezy_policejob",
          "resource": "sleezy_policejob",
          "name": "Advanced Police Job System",
          "version": "1.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Complete law enforcement suite featuring MDT, evidence & forensics, roster management, armory, garage, bodycam, riot shield, snake cam, spikes, and billing.",
          "features": [
            "Integrated MDT, incident reports, BOLO tracking, and evidence lockers",
            "Department roster, grade-locked armory, and job vehicle garages",
            "Tactical utilities including spikes, grappler, riot shield, and bodycam overlay",
            "Multi-framework job and inventory bridge (QBox, QBCore, ESX)"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.PoliceJobs",
              "desc": "Job names granted LEO access (police, sheriff, bcso, sasp)."
            },
            {
              "key": "Config.Stations",
              "desc": "Coordinates for duty desks, armories, lockers, and garages."
            },
            {
              "key": "Config.Evidence",
              "desc": "Configure casing/blood evidence timers and lab analysis."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_ambulance",
          "resource": "sleezy_ambulance",
          "name": "Advanced Ambulance & EMS System",
          "version": "1.13.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Multi-hospital EMS job featuring body-part injury diagnosis, stretchers, medical bags, knockout mechanics, and hospital check-in NPCs.",
          "features": [
            "Per-limb injury diagnosis and targeted medical treatment items",
            "Interactive stretchers, hospital beds, and configurable check-in NPCs",
            "Multi-hospital respawn and dispatch routing",
            "Bundled bridge supporting QBox, QBCore, ESX, and major inventories"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Hospitals",
              "desc": "Hospital check-in desks, bed lists, blip settings, and respawn points."
            },
            {
              "key": "Config.EMSJobs",
              "desc": "Job names authorized for EMS menus and treatment items."
            },
            {
              "key": "Config.RespawnTimer",
              "desc": "Downed timer and automatic check-in fee settings."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_prison",
          "resource": "sleezy_prison",
          "name": "Advanced Prison System",
          "version": "2.4.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Comprehensive correctional facility system with intake/mugshots, prison jobs, cafeteria/gym activities, parole, multi-stage escapes, and multi-map presets.",
          "features": [
            "Automated intake, uniform switching, mugshots, and sentence tracking",
            "Interactive work tasks that reduce remaining sentence time",
            "Configurable multi-map presets with included interior support",
            "Works across QBox, QBCore, ESX, ND_Core, and Standalone"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "ND_Core",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_advanced_garages",
          "resource": "sleezy_advanced_garages",
          "name": "Advanced Garages System",
          "version": "3.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Complete vehicle storage solution supporting public, job, gang, and private land/air/sea garages, impound lots, and player-to-player vehicle transfers.",
          "features": [
            "Public, job, gang, and housing garages for cars, boats, and aircraft",
            "Full impound system with configurable release fees and officer holds",
            "Instant vehicle transfer, nickname labels, and fuel/damage persistence",
            "Includes bundled sleezy_textui and clean dark NUI showroom cards"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Garages",
              "desc": "Define public, job, gang, air, and sea garage locations and spawn points."
            },
            {
              "key": "Config.Impounds",
              "desc": "Configure impound lots, retrieval fees, and LEO impound permissions."
            },
            {
              "key": "Config.VehicleKeys",
              "desc": "Auto-detects qbx_vehiclekeys, qb-vehiclekeys, or custom key exports."
            },
            {
              "key": "Config.Fuel",
              "desc": "Auto-detects ox_fuel, LegacyFuel, or ps-fuel for state persistence."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_mining",
          "resource": "sleezy_mining",
          "name": "Advanced Mining System",
          "version": "2.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Progressive career mining system with 5 upgradeable drill tiers, durability & repair, 144 FPS animated vein-strike mini-game, smelting, and ore traders.",
          "features": [
            "Five progressive drill tiers with durability, heat, and repair mechanics",
            "High-FPS CEF-safe animated vein-strike mini-game",
            "Configurable quarry zones, ore loot tables, smelting recipes, and buyers",
            "Persistent career level progression stored in SQL"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Drills",
              "desc": "Configure all 5 drill tiers, durability, speed, and bonus yield."
            },
            {
              "key": "Config.MiningZones",
              "desc": "Quarry coordinates, node respawn timers, and blip styling."
            },
            {
              "key": "Config.Smelting",
              "desc": "Furnace locations, ore-to-ingot recipes, and buyer pricing."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_chopshop",
          "resource": "sleezy_chopshop",
          "name": "Advanced Chop Shop System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Multiplayer vehicle dismantling job with jack stands, equipped power drill, interactive part removal mini-games, and career contracts.",
          "features": [
            "Supports solo or co-op dismantling on synchronized vehicles",
            "Physical wheel, door, hood, and trunk removal with animations",
            "Configurable cooldowns, police alert hooks, and material payouts"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_metaldetecting",
          "resource": "sleezy_metaldetecting",
          "name": "Advanced Metal Detecting System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Beach and wilderness treasure-hunting activity with audio/visual proximity signals, digging animations, and configurable loot tables.",
          "features": [
            "Real-time signal strength feedback as players sweep sandy or soil zones",
            "Configurable rarity tiers, zone multipliers, and antique buyers",
            "Plug-and-play item definitions for ox, qb, qs, and ESX"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_dumpsterdiving",
          "resource": "sleezy_dumpsterdiving",
          "name": "Advanced Dumpster Diving System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable city scavenging activity with per-dumpster cooldowns, skill checks, and customizable scrap/loot pools.",
          "features": [
            "Targets standard city dumpsters automatically via ox_target, qb-target, or [E]",
            "Server-tracked per-prop cooldowns prevent repeat farming",
            "Configurable loot tables, chances, and animation timings"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_vehiclecrafting",
          "resource": "sleezy_vehiclecrafting",
          "name": "Advanced Vehicle Crafting System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Blueprint-based vehicle assembly workbench for mechanic shops and player businesses.",
          "features": [
            "Configurable vehicle blueprints, component recipes, and build timers",
            "Job or grade restrictions with database-backed garage delivery",
            "Clean NUI crafting catalog with live material checks"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_vehicletransfer",
          "resource": "sleezy_vehicletransfer",
          "name": "Advanced Vehicle Transfer System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Secure player-to-player vehicle title transfer with confirmation prompts and optional transfer fees.",
          "features": [
            "Prevents scam trades with two-sided confirmation UI",
            "Updates owned vehicle database records safely across QBox, QBCore, and ESX",
            "Configurable transfer tax, cooldowns, and Discord transaction logs"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_dv",
          "resource": "sleezy_dv",
          "name": "Advanced Vehicle DV System",
          "version": "1.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Automated and manual city vehicle cleanup with countdown toast alerts and smart protection for occupied or owned vehicles.",
          "features": [
            "Scheduled citywide cleanup intervals with multi-stage warnings",
            "Protects occupied vehicles, emergency fleets, and configured safe zones",
            "Staff commands for instant cleanup or cancelling an active countdown"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.IntervalMinutes",
              "desc": "Automatic cleanup interval (set 0 for manual-only mode)."
            },
            {
              "key": "Config.Warnings",
              "desc": "Countdown notification milestones prior to deletion."
            },
            {
              "key": "Config.ProtectedClasses",
              "desc": "Vehicle classes or plates exempt from cleanup."
            }
          ],
          "commands": [
            {
              "cmd": "/cardv",
              "desc": "Starts a timed citywide vehicle cleanup countdown."
            },
            {
              "cmd": "/dvnow",
              "desc": "Runs an immediate vehicle cleanup."
            },
            {
              "cmd": "/dvcancel",
              "desc": "Cancels an active cleanup countdown."
            }
          ],
          "notes": []
        },
        {
          "slug": "sleezy_shelfshop",
          "resource": "sleezy_shelfshop",
          "name": "Advanced Shelf & Supply System",
          "version": "1.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Player-owned display shelves and storefront supply system with precision min-Z bounding-box ground snapping.",
          "features": [
            "Placeable display shelves that snap flush to floors and freeze cleanly",
            "Configurable stock management, pricing, and revenue collection",
            "Multi-framework target and inventory support"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_shopcreator",
          "resource": "sleezy_shopcreator",
          "name": "Advanced Shop Creator",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "In-game tool for server owners to create, position, and stock custom NPC or point-based stores without editing code.",
          "features": [
            "Create unlimited general, job-locked, or item-gated shops in-game",
            "Configurable blips, NPC ped models, payment accounts, and stock items",
            "Saves cleanly to database or JSON persistence"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_vipshop",
          "resource": "sleezy_vipshop",
          "name": "Advanced VIP Shop",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Dedicated supporter store NUI allowing players to redeem virtual server tokens or credits for in-game cosmetic and utility rewards.",
          "features": [
            "Clean dark showroom UI with category tabs and item previews",
            "Server-validated balances and purchase logs via Discord webhooks",
            "Configurable virtual currency source and item catalog"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_factionshop",
          "resource": "sleezy_factionshop",
          "name": "Advanced Faction Market",
          "version": "1.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Interactive laptop NUI market gated by gang, job, qs-gangs, or admin grant with live stock tracking.",
          "features": [
            "Supports job, gang, qs-gangs, and individual player grant permissions",
            "Supports framework money accounts or custom item currencies",
            "Live global or per-faction stock limits with automatic restock schedules"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_icebox",
          "resource": "sleezy_icebox",
          "name": "Advanced Ice Box System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": "GUIDE",
          "summary": "Complete jewelry boutique and storefront system — includes our full written installation and troubleshooting guide replacing the unavailable YouTube tutorial.",
          "features": [
            "Interactive jewelry display counters, crafting/catalog menus, and custom items",
            "Auto-detects QBox, QBCore, or ESX with ox_inventory, qb-inventory, and qs-inventory",
            "Supports ox_target, qb-target, or automatic [E] TextUI fallback",
            "Full config.lua control over store coordinates, pricing, recipes, and job locks"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Leave as 'auto' to auto-detect qbx_core, qb-core, or es_extended."
            },
            {
              "key": "Config.Inventory",
              "desc": "Leave as 'auto' to auto-detect ox_inventory, qb-inventory, or qs-inventory."
            },
            {
              "key": "Config.Target",
              "desc": "Auto-detects ox_target, qb-target, or falls back to [E] prompt."
            },
            {
              "key": "Config.Locations",
              "desc": "Update counter/shop vector4 coords to match your Ice Box interior MLO."
            },
            {
              "key": "Config.Prices / Recipes",
              "desc": "Adjust catalog item prices, crafting requirements, and job restrictions."
            }
          ],
          "commands": [],
          "notes": [
            {
              "kind": "success",
              "title": "MLO Load Order Tip",
              "body": "If you use a separate Ice Box interior MLO, always ensure the MLO resource BEFORE ensure sleezy_icebox in server.cfg, then update your counter vector4 coordinates in config.lua."
            },
            {
              "kind": "warning",
              "title": "Blank Icons or Craft Errors",
              "body": "Copy every PNG from install/images/ into your inventory images folder, confirm every item name referenced in config.lua exists in your inventory items file (or ESX SQL table), and perform a full server restart."
            }
          ]
        },
        {
          "slug": "sleezy_contactless",
          "resource": "sleezy_contactless",
          "name": "Contactless Transfer System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Fast proximity-based in-game virtual currency transfers between nearby players with confirmation prompts.",
          "features": [
            "Quick nearby-player selection with anti-mistype confirmation",
            "Configurable transfer limits, fees, and transaction logs",
            "Supports QBox, QBCore, and ESX banking accounts"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_makeitrain",
          "resource": "sleezy_makeitrain",
          "name": "Make It Rain System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Synchronized nightclub and social celebration animation dispersing fictional in-game cash props around nearby players.",
          "features": [
            "Synced animation and visual bill particle effects for nearby players",
            "Configurable virtual in-game currency cost and cooldowns",
            "Purely fictional GTA V roleplay entertainment feature"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_photos",
          "resource": "sleezy_photos",
          "name": "Advanced Photos System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "In-game camera and printable photo item system allowing players to capture, view, and share snapshots.",
          "features": [
            "Custom camera viewfinder with zoom and filter toggles",
            "Saves captured photos as viewable inventory items with metadata",
            "Configurable webhook/image hosting integration in config.lua"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "screenshot-basic"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        }
      ]
    },
    {
      "id": "lifestyle",
      "name": "Lifestyle, Social & Bundles",
      "description": "Family/Relationships, BearToys Workshop, backpacks, wigs, outfit bags, nightlife, and rewards.",
      "scripts": [
        {
          "slug": "sleezy_family_bundle",
          "resource": "sleezy_family_bundle",
          "name": "Family, Marriage & Pregnancy Bundle",
          "version": "1.2.6",
          "platform": "FiveM",
          "badge": "UPDATED",
          "summary": "Complete relationship and family roleplay suite combining Family Core, Marriage, and Pregnancy with full qs-inventory and op-clothing compatibility.",
          "features": [
            "Includes sleezy_family_core (v1.0.4), sleezy_marriage (v10.2.3), and sleezy_pregnancy (v1.2.6)",
            "Full ox_inventory, qb-inventory, and qs-inventory support including rings and certificates",
            "Native op-clothing, illenium-appearance, and qb-clothing bump/outfit bridges",
            "Includes ANIMATIONS_GUIDE.md detailing paired animation setup for dpemotes/rpemotes/scully"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "codem-inventory",
            "tgiann-inventory"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework / Inventory",
              "desc": "Auto-detects QBox, QBCore, ESX and ox/qb/qs inventories across all 3 resources."
            },
            {
              "key": "Config.Clothing",
              "desc": "Auto-detects illenium-appearance, op-clothing, or qb-clothing."
            },
            {
              "key": "Config.Animations",
              "desc": "Configure paired emote command/trigger names matching your emote pack."
            },
            {
              "key": "Config.Medical",
              "desc": "Set ultrasound, wellness check, and delivery desk coordinates."
            }
          ],
          "commands": [],
          "notes": [
            {
              "kind": "info",
              "title": "Bundle Start Order",
              "body": "Always start sleezy_family_core BEFORE sleezy_marriage and sleezy_pregnancy in server.cfg. Review ANIMATIONS_GUIDE.md inside the bundle for paired animation setup."
            }
          ]
        },
        {
          "slug": "sleezy_bestfriends",
          "resource": "sleezy_bestfriends",
          "name": "Advanced Best Friends System",
          "version": "1.0.4",
          "platform": "FiveM",
          "badge": null,
          "summary": "Deep friendship progression system with shared stashes, scrapbooks, gift exchanges, and friendship tier perks.",
          "features": [
            "Multi-tier friendship XP, milestones, and shared memory scrapbooks",
            "Full ox_inventory, qb-inventory, and qs-inventory gift item & icon support",
            "Compatible with op-clothing and includes ANIMATIONS_GUIDE.md"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "codem-inventory",
            "tgiann-inventory"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_beartoys",
          "resource": "sleezy_beartoys",
          "name": "Advanced BearToys Workshop",
          "version": "1.3.0",
          "platform": "FiveM",
          "badge": "NEW",
          "summary": "Interactive 3D collector bear crafting, painting, customization, shoulder-wearing, bulk crafting, bulk selling (5+ items), and continuous auto-selling system.",
          "features": [
            "Interactive 3D workbench painting, patterns, bows, and necklace accessories",
            "Bulk crafting (1x, 5x, 10x, 25x or custom maxPerBatch) with atomic rollback safety",
            "Bulk selling 5+ BearToys with configurable tier multipliers or fixed customTierPrices",
            "Continuous auto-selling via /selltoys — buyers cycle automatically until /stopselltoys"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "shared/config.lua",
          "configKeys": [
            {
              "key": "Config.BulkCraft",
              "desc": "Enable/disable bulk crafting, preset quantities {1, 5, 10, 25}, and maxPerBatch."
            },
            {
              "key": "Config.BulkSell",
              "desc": "Configure bulk sale quantities, priceMultipliers, and customTierPrices."
            },
            {
              "key": "Config.ContinuousSelling",
              "desc": "Toggle continuous /selltoys loop, delayBetweenBuyers, and maxCycleSales."
            },
            {
              "key": "Config.Commands",
              "desc": "Customize /toyshop, /selltoys, /stopselltoys, /removetoy, and /canceltoysale."
            }
          ],
          "commands": [
            {
              "cmd": "/toyshop",
              "desc": "Opens the BearToys supply shop (if command enabled)."
            },
            {
              "cmd": "/selltoys [qty]",
              "desc": "Starts selling BearToys (continuous auto-sell cycles buyers automatically)."
            },
            {
              "cmd": "/stopselltoys",
              "desc": "Stops continuous street selling cleanly."
            },
            {
              "cmd": "/removetoy",
              "desc": "Removes a shoulder-mounted BearToy collectible."
            }
          ],
          "notes": [
            {
              "kind": "success",
              "title": "BearToys Workshop v1.3.0 Naming",
              "body": "Resource name sleezy_beartoys, inventory items (sleezy_beartoy_*), and configurable commands (/selltoys, /stopselltoys, /toyshop) are unified under the BearToys Workshop standard."
            }
          ]
        },
        {
          "slug": "sleezy_sneakers",
          "resource": "sleezy_sneakers",
          "name": "Advanced Sneakers System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Lore-friendly streetwear sneaker crafting, 10-level Sneaker Street reputation progression, and placeable display stands.",
          "features": [
            "100% lore-friendly original sneaker designs and collectible boxes",
            "10-level reputation progression unlocking higher-tier drops and sales",
            "Placeable display racks and multi-target interaction support"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_wigs",
          "resource": "sleezy_wigs",
          "name": "Advanced Wigs & Bundles",
          "version": "1.5.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Interactive wig styling, wearable hair bundles, snatching mechanics, and configurable bulk-sale limits & transaction cooldowns.",
          "features": [
            "Wearable wig and hair bundle items with custom styling shop",
            "Server-enforced Config.BulkSell caps (maxQtyPerTransaction, maxPerBuyer, allowSellAll)",
            "Optional Config.SellCooldown timer between transactions to protect economy pacing"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.BulkSell",
              "desc": "Set maxQtyPerTransaction, maxPerBuyer, and allowSellAll (default false)."
            },
            {
              "key": "Config.SellCooldown",
              "desc": "Enable cooldown seconds between wig sales to prevent full-inventory dumps."
            },
            {
              "key": "Config.Shop",
              "desc": "Salon coordinates, ped model, and bundle catalog prices."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_outfitbag",
          "resource": "sleezy_outfitbag",
          "name": "Advanced Outfit Bag",
          "version": "2.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Portable Small (5-slot) and Large (10-slot) outfit bags allowing players to save, rename, and swap outfits anywhere with reliable persistence.",
          "features": [
            "Small (5-slot) and Large (10-slot) usable bag items with unique sleezyBagId metadata",
            "Verified outfit saving & persistence on QBCore + ox_inventory, qb-inventory, and qs-inventory",
            "Works with illenium-appearance, qb-clothing, fivem-appearance, and op-clothing"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "codem-inventory",
            "tgiann-inventory"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Bags",
              "desc": "Configure small/large item names, slot capacities, and placement prop."
            },
            {
              "key": "Config.Appearance",
              "desc": "Auto-detects your clothing/appearance script."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_backpack",
          "resource": "sleezy_backpack",
          "name": "Sleezy Custom Backpacks V2",
          "version": "2.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Wearable extra-storage backpacks with gender-aware upright attachment, SHA-256 PIN locks, anti-nesting checks, and NPC shop.",
          "features": [
            "Fixed upright spine attachment (SKEL_Spine3) on both male and female freemode peds",
            "Optional SHA-256 PIN lock protection and anti-backpack-inside-backpack checks",
            "Configurable weight/slot sizes per backpack tier and built-in shop NPC"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Backpacks",
              "desc": "Define each backpack item, stash slots/weight, prop model, and offsets."
            },
            {
              "key": "Config.FemaleOffsets",
              "desc": "Gender-specific upright bone offsets for mp_f_freemode_01 characters."
            },
            {
              "key": "Config.PinLock",
              "desc": "Toggle PIN protection and reset options."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_iclothing",
          "resource": "sleezy_iclothing",
          "name": "Inventory Clothing & Jewelry",
          "version": "1.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Turn clothing pieces and chains into wearable inventory items with an interactive diamond tester NUI and optional snatch mechanics.",
          "features": [
            "Equip/unequip shirts, masks, chains, and hats directly as inventory items",
            "Interactive diamond tester NUI and jewelry customization options",
            "Configurable permissions and safe-zone restrictions"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_periods",
          "resource": "sleezy_periods",
          "name": "Realistic Cycle & Hygiene System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Optional realism wellness tracker with pharmacy care products, personal journal UI, EMS check command, and admin controls.",
          "features": [
            "Clean cycle tracker NUI and personal wellness journal",
            "Configurable pharmacy counter shops and care product items",
            "Includes /periodcheck for EMS and /periodadmin for staff"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Pharmacy",
              "desc": "Pharmacy shop coordinates and care product pricing."
            },
            {
              "key": "Config.CycleLength",
              "desc": "Adjust stage durations and optional status effects."
            }
          ],
          "commands": [
            {
              "cmd": "/periodcheck",
              "desc": "EMS wellness check command."
            },
            {
              "cmd": "/periodadmin",
              "desc": "Staff management panel."
            }
          ],
          "notes": []
        },
        {
          "slug": "sleezy_hookahlounge",
          "resource": "sleezy_hookahlounge",
          "name": "Hookah Lounge System",
          "version": "1.4.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Interactive lounge tables, coal heaters, 16 flavors, and portable placeable hookahs with synced smoke effects and audio.",
          "features": [
            "Preconfigured lounge tables plus portable placeable hookah sets with 3D preview",
            "16 configurable flavors, coal heating timers, and pass-hose interactions",
            "Synchronized smoke particles and audio across nearby clients"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_smokingv2",
          "resource": "sleezy_smokingv2",
          "name": "Advanced Smoking System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Rolling, lighting, puffing, and pass-to-nearby-player social roleplay system with 30+ configurable varieties and 12 vape flavors.",
          "features": [
            "Synced hand props, lighter animations, smoke particles, and pass mechanic",
            "Configurable item names, effects, and stress-relief hooks in config.lua",
            "Full ox, qb, qs, and ESX install snippets included"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_poledance",
          "resource": "sleezy_poledance",
          "name": "Nightclub Stage Performance",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable nightclub stage poles with synchronized dance routines and audience interaction spots.",
          "features": [
            "Add unlimited stage pole vector4 positions in config.lua",
            "Multiple selectable performance routines with clean entry/exit handling",
            "Lightweight proximity checks with zero idle resmon spike"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_escort",
          "resource": "sleezy_escort",
          "name": "VIP Nightlife & Companion Agency",
          "version": "2.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Fictional GTA V nightlife & VIP companion agency management system featuring synchronized NPC customization, safe network entity handling, and op-clothing support.",
          "features": [
            "Fixed QBCore network entity validation during companion customization (zero net-ID errors)",
            "Native op-clothing, illenium-appearance, and qb-clothing bridge support",
            "Configurable agency locations, rosters, schedules, and permissions in config.lua"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework / Clothing",
              "desc": "Auto-detects QBox, QBCore, ESX and op-clothing / illenium-appearance."
            },
            {
              "key": "Config.Locations",
              "desc": "Configure agency desk and lounge coordinates."
            },
            {
              "key": "Config.Limits",
              "desc": "Adjust cooldowns, limits, and agency economy settings."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_femalerewards",
          "resource": "sleezy_femalerewards",
          "name": "Female Rewards System",
          "version": "2.4.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Discord-role-verified rewards hub with daily/weekly claim streaks, mystery boxes, and a 30-item Sweet Shop.",
          "features": [
            "Optional Discord role verification for member perks",
            "Daily and weekly claim tracking with mystery box rewards",
            "Includes 30-item Sweet Shop configuration and optional ESX food SQL"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_girlsrewards",
          "resource": "sleezy_girlsrewards",
          "name": "Girls' Rewards Boutique",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Themed boutique rewards kiosk offering customizable daily perks, gift packs, and VIP lounge bonuses.",
          "features": [
            "Clean boutique NUI with configurable claim cooldowns and reward pools",
            "Optional Discord role or job gating via config.lua",
            "Full multi-framework and multi-inventory compatibility"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_malerewards",
          "resource": "sleezy_malerewards",
          "name": "Male Rewards System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Dedicated rewards hub with daily/weekly check-ins, tiered milestone boxes, and customizable reward pools.",
          "features": [
            "Configurable streak bonuses, cash/item rewards, and cooldown timers",
            "Server-validated claims prevent duplicate redemptions",
            "Plug-and-play setup for QBox, QBCore, and ESX"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_ladiesmarket",
          "resource": "sleezy_ladiesmarket",
          "name": "Ladies Market Tablet System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Interactive handheld tablet marketplace for boutique items, crafting supplies, and community shop orders.",
          "features": [
            "Responsive tablet NUI with category filters and cart checkout",
            "Configurable catalog items, prices, and role/item access requirements",
            "Supports ox_inventory, qb-inventory, and qs-inventory"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_giftbox",
          "resource": "sleezy_giftbox",
          "name": "Advanced Starter Gift Box",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "First-join starter pack system allowing new citizens to claim curated starter items, cash, and an optional starter vehicle once per character.",
          "features": [
            "One-time per-character claim tracking persisted in SQL",
            "Supports multiple themed starter profiles with custom item lists",
            "Automatic vehicle key handoff for starter vehicles"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_televisionv2",
          "resource": "sleezy_televisionv2",
          "name": "Advanced Television System V2",
          "version": "2.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Synchronized in-world DUI television playback supporting YouTube, Twitch, direct URLs, and local media across nearby players.",
          "features": [
            "Supports existing world TV props plus placeable portable TVs",
            "Server-synced playback timestamps and proximity volume control",
            "Configurable URL whitelist/blacklist and permission controls"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_crutch",
          "resource": "sleezy_crutch",
          "name": "Advanced Crutch & Wheelchair",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Custom streamed crutches and wheelchairs with usable medical items, EMS/staff commands, and clean death cleanup.",
          "features": [
            "Custom streamed crutch and wheelchair models included",
            "Server-validated exports for ambulance scripts to apply mobility aids",
            "Automatic cleanup on revive, disconnect, or timer expiry"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_trackingtags",
          "resource": "sleezy_trackingtags",
          "name": "Signal Tracking Tags System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Lore-friendly GPS signal tracker tags that can be attached to vehicles or gear and monitored on an interactive map UI.",
          "features": [
            "100% lore-friendly tactical signal tag items and scanner UI",
            "Live blip ping intervals with configurable battery duration",
            "Removal/countermeasure support for balanced server roleplay"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_portal",
          "resource": "sleezy_portal",
          "name": "Advanced Portal System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable teleportation markers and interior transition points with optional job, item, or vehicle-allowed rules.",
          "features": [
            "Create unlimited two-way or one-way transition points in config.lua",
            "Supports on-foot and in-vehicle transitions with smooth screen fades",
            "Optional job, gang, or keycard item restrictions"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_rank_bundle",
          "resource": "sleezy_rank_bundle",
          "name": "Rank Bundle Suite",
          "version": "2.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Four-resource supporter rank suite bundling Baddie Phone, Hustle Phone, Love Trap, and Private Harvest into one unified package.",
          "features": [
            "Includes sleezy_baddiephone (v2.1.0), sleezy_hustlephone (v2.1.0), sleezy_lovetrap (v2.2.0), and sleezy_private_harvest (v2.1.0)",
            "Each sub-resource can be configured or toggled independently",
            "Full QBox, QBCore, ESX, and ox/qb/qs inventory support"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_coms",
          "resource": "sleezy_coms",
          "name": "Advanced Community Service (COMS)",
          "version": "1.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable correctional community service system with per-task durations, global duration multiplier, JSON persistence, and uniform swaps.",
          "features": [
            "Per-task duration (ms), Config.DefaultTaskDuration, and Config.TaskDurationMultiplier",
            "Persists unfinished service counts across reconnects via JSON storage",
            "Supports illenium-appearance, qb-clothing, and esx_skin uniform switching"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.DefaultTaskDuration",
              "desc": "Fallback task duration in milliseconds when a task omits its own duration."
            },
            {
              "key": "Config.TaskDurationMultiplier",
              "desc": "Global multiplier (e.g. 0.5 for 2x faster, 2.0 for 2x slower) scaling all tasks."
            },
            {
              "key": "Config.Tasks",
              "desc": "Individual task locations, animations, and per-task duration overrides."
            }
          ],
          "commands": [
            {
              "cmd": "/coms [id] [tasks]",
              "desc": "Assigns community service tasks to a player (LEO/Staff)."
            },
            {
              "cmd": "/endcoms [id]",
              "desc": "Clears active community service early."
            }
          ],
          "notes": []
        }
      ]
    },
    {
      "id": "street",
      "name": "Competitive & Street RP",
      "description": "Arenas, combat utilities, zones, squads, rewards wheels, and configurable RP economy scripts.",
      "scripts": [
        {
          "slug": "sleezy_hopouts",
          "resource": "sleezy_hopouts",
          "name": "Advanced Hopouts Arena",
          "version": "1.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Competitive squad Hopouts arena featuring party matchmaking, map ban voting, shrinking storm rings, and an ELO leaderboard.",
          "features": [
            "Squad parties, queue matchmaking, and interactive map ban voting",
            "Shrinking zone storm, isolated routing buckets, and safe inventory restoration",
            "Zero conflicting default keybinds — enter matches cleanly at arena hubs"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_wars",
          "resource": "sleezy_wars",
          "name": "Advanced Wars Arena System",
          "version": "1.4.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Admin-hosted competitive team Wars arenas with squad lobbies, configurable round loadouts, and isolated inventory safety.",
          "features": [
            "Host structured team tournaments inside dedicated routing buckets",
            "Choose between player loadouts or built-in balanced round loadouts",
            "Automatic post-match revive, gear restoration, and live scoreboards"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_redzone",
          "resource": "sleezy_redzone",
          "name": "Advanced Redzone System",
          "version": "2.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Dynamic rotating PvP combat zones with live leaderboard HUD, streak rewards, and automatic multi-medical revive adapters.",
          "features": [
            "Automatic scheduled zone rotation across configurable map coordinates",
            "Live kill/leader HUD and configurable in-game reward payouts",
            "Auto-detects wasabi_ambulance, qbx_medical, qb-ambulancejob, and sleezy_ambulance"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_greenzone",
          "resource": "sleezy_greenzone",
          "name": "Advanced Greenzone Creator",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Create protected safe zones with speed caps, combat restrictions, and optional map radius blips.",
          "features": [
            "Define polygon or spherical safe zones cleanly in config.lua",
            "Optional weapon holster enforcement, ghosting, and vehicle speed limits",
            "Exempt staff or emergency jobs via permission rules"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_squads",
          "resource": "sleezy_squads",
          "name": "Advanced Squads System",
          "version": "2.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Tactical team management with live squad HUD, overhead member tags, map blips, 3D world pings, and shared squad funds.",
          "features": [
            "Real-time health/armor squad HUD and customizable 3D world ping markers",
            "Overhead teammate tags and optional map blips with range controls",
            "Multi-framework death-state adapters and clean party invite flow"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_oneshot",
          "resource": "sleezy_oneshot",
          "name": "Advanced One Shot Headshot",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Precision headshot lethality controller with optional anti-cover desync protection to prevent behind-cover eliminations.",
          "features": [
            "Enforces consistent 1-shot head lethality (SKEL_Head) with weapon whitelist/blacklist",
            "Built-in Config.AntiCoverDesync raycast/LOS validation refunds stale desync hits",
            "Zero framework dependency — plug and play on any FiveM server"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Enabled",
              "desc": "Master toggle for one-shot headshot enforcement."
            },
            {
              "key": "Config.AntiCoverDesync",
              "desc": "Enable LOS/cover check and stale damage refund protection."
            },
            {
              "key": "Config.ExcludedWeapons",
              "desc": "Weapon hashes exempt from instant headshot lethality (e.g. stun/melee)."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_damagemp",
          "resource": "sleezy_damagemp",
          "name": "Advanced Weapon Damage System",
          "version": "1.6.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Live in-game /weapon balance console for tuning damage multipliers, distance falloff curves, hit-region scaling, and addon weapons.",
          "features": [
            "Adjust base damage, headshot, torso, limb, and vehicle multipliers live",
            "Supports vanilla and custom addon weapon hashes with JSON persistence",
            "Zero server restart required when saving balance profiles"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.AdminAce",
              "desc": "ACE permission allowed to open the /weapon balance console."
            },
            {
              "key": "Config.FalloffCurves",
              "desc": "Configure range-based damage falloff per weapon class."
            }
          ],
          "commands": [
            {
              "cmd": "/weapon",
              "desc": "Opens the live weapon balance configuration panel (Staff)."
            }
          ],
          "notes": []
        },
        {
          "slug": "sleezy_weaponjamming",
          "resource": "sleezy_weaponjamming",
          "name": "Advanced Weapon Jamming",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Adds configurable weapon jam probabilities tied to durability or firing streaks with interactive clear-jam animations.",
          "features": [
            "Configurable jam chance per weapon class and durability threshold",
            "Optional skill check to clear a jam under pressure",
            "Exempt specific weapons or emergency service loadouts in config.lua"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_switch",
          "resource": "sleezy_switch",
          "name": "Tactical Fire-Mode Selector",
          "version": "2.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Server-authoritative fictional FiveM weapon fire-mode conversion item with atomic rollback safety and configurable weapon pairs.",
          "features": [
            "Server-validated item conversion prevents duplication or lost items",
            "Define allowed input/output fictional weapon pairs directly in config.lua",
            "Full ox_inventory, qb-inventory, qs-inventory, and ESX compatibility"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_hitmarker",
          "resource": "sleezy_hitmarker",
          "name": "Advanced Hitmarker System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Lightweight customizable hitmarker reticle and floating damage indicator with headshot feedback.",
          "features": [
            "Client toggle command so players can enable/disable hitmarkers anytime",
            "Distinct normal, armor, and headshot colors plus optional sound tick",
            "Negligible client resmon overhead"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_knockout",
          "resource": "sleezy_knockout",
          "name": "Advanced Knockout System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Unarmed and blunt-melee knockout mechanic with configurable stagger duration, screen effects, and weapon exclusion list.",
          "features": [
            "Configurable knockout health threshold, duration, and cooldowns",
            "Weapon exclusion list to restrict which melee tools can trigger knockouts",
            "Clean integration with hospital/ambulance scripts"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_bodybag",
          "resource": "sleezy_bodybag",
          "name": "Advanced Body Bag & CK System",
          "version": "1.6.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Medical and forensic body handling system featuring smart downed-player gating, toe-tag tracking, transport, burial, cremation, and optional CK workflow.",
          "features": [
            "Smart [E] gating ensures prompts appear only for downed/dead targets, never living players",
            "Toe-tag records, stretcher/vehicle loading, and burial/cremation locations",
            "Optional staff-controlled Character Kill (CK) module disabled by default"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_cases",
          "resource": "sleezy_cases",
          "name": "Advanced Case Opening System",
          "version": "2.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Animated virtual reward crate spinner featuring playtime coin earning, rarity broadcasts, and server-verified fictional in-game item prizes.",
          "features": [
            "Smooth animated horizontal roulette spinner with configurable drop weights",
            "Earn virtual playtime coins automatically or redeem in-game crate items",
            "100% server-authoritative rolls for fictional in-game rewards only"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_casino_wheel",
          "resource": "sleezy_casino_wheel",
          "name": "Advanced Casino Wheel System",
          "version": "4.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Server-authoritative 3D DUI Lucky Wheel with persistent cooldowns, pending-reward safety, and configurable fictional in-game prize slices.",
          "features": [
            "Synchronized 3D wheel spin animation visible to all nearby players",
            "Pending-reward settlement ensures players never lose prizes on disconnect",
            "Configurable spin intervals, prize tiers, and fictional in-game currency/vehicle rewards"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_atmrobbery",
          "resource": "sleezy_atmrobbery",
          "name": "Advanced ATM Robbery System",
          "version": "1.2.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Fictional GTA V heist activity offering 9 independently toggleable ATM interaction methods, skill checks, and police dispatch hooks.",
          "features": [
            "Nine toggleable methods (crowbar, rope, drill, thermal, hacking, and more)",
            "Configurable minimum police count, cooldowns, and dispatch adapters",
            "Full multi-framework and multi-inventory support"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_blackmarket",
          "resource": "sleezy_blackmarket",
          "name": "Advanced Black Market System",
          "version": "1.3.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Daily relocating mobile vendor van with NPC driver, cinematic zoom camera, drag-and-drop basket UI, and server-synced daily stock.",
          "features": [
            "Automatically rotates between configured map coordinates on a daily schedule",
            "Modern drag-and-drop NUI shopping cart with live stock counters",
            "Configurable accepted in-game currencies and item catalogs"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_drugmanager",
          "resource": "sleezy_drugmanager",
          "name": "Economy & Processing Creator",
          "version": "3.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "In-game builder for configuring fictional FiveM RP gathering points, processing benches, custom crafting recipes, and target zones.",
          "features": [
            "Create gathering spots, crafting benches, and multi-step RP recipes in-game",
            "Supports ox_target, qb-target, and [E] TextUI automatically",
            "All coordinates, timers, and item outputs remain configurable in config.lua"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_drugsales",
          "resource": "sleezy_drugsales",
          "name": "Street Sales Economy System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable fictional street-economy NPC handoff system with live NUI HUD, territory multipliers, police scaling, and an in-game /drugadmin panel.",
          "features": [
            "Dynamic NPC customer interactions with configurable zone pricing",
            "In-game admin panel for adjusting zones, multipliers, and active items",
            "Supports ox_inventory, qb-inventory, and qs-inventory"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_usable_drugs",
          "resource": "sleezy_usable_drugs",
          "name": "Usable RP Effects System",
          "version": "1.1.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Lightweight usable RP consumable items with synchronized animations, custom streamed props, and configurable screen/status effects.",
          "features": [
            "Eight preconfigured fictional RP consumables with custom props",
            "Configurable duration, screen post-FX, stamina/armor modifiers, and cooldowns",
            "Plug-and-play item templates for ox, qb, qs, and ESX"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_plug",
          "resource": "sleezy_plug",
          "name": "Street Supply Contact System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable fictional RP wholesale supplier contact offering scheduled drop orders and reputation tiers.",
          "features": [
            "Order wholesale RP supplies via configurable phone/contact interactions",
            "Dynamic drop locations, stock cooldowns, and reputation discounts",
            "Fully customizable item list and pricing in config.lua"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib",
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_npcdealer",
          "resource": "sleezy_npcdealer",
          "name": "NPC Street Vendor System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable stationary or rotating NPC trade contacts for fictional street-economy RP loops.",
          "features": [
            "Set custom NPC models, schedules, and buy/sell item tables in config.lua",
            "Optional police count thresholds and alert hooks",
            "Works across QBox, QBCore, and ESX"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_moneywash",
          "resource": "sleezy_moneywash",
          "name": "Currency Exchange RP System",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": null,
          "summary": "Configurable fictional RP marked-bills exchange stations with adjustable tax rates, batch timers, and optional keycard gating.",
          "features": [
            "Define static or rotating exchange locations in config.lua",
            "Configurable conversion percentage, processing delay, and minimum/maximum amounts",
            "Supports dirty money items or framework black-money accounts"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Set to 'auto' to detect your framework automatically or pin a specific framework."
            },
            {
              "key": "Config.Inventory",
              "desc": "Set to 'auto' for automatic inventory detection (ox, qb, qs, or esx)."
            },
            {
              "key": "Config.Locale",
              "desc": "Select your active language file inside locales/."
            },
            {
              "key": "Config.Debug",
              "desc": "Toggle verbose console diagnostics during initial setup."
            }
          ],
          "commands": [],
          "notes": []
        }
      ]
    },
    {
      "id": "redm",
      "name": "RedM Scripts",
      "description": "Native RedM roleplay resources built for VORP Core, RSG Core, and RedEM:RP servers.",
      "scripts": [
        {
          "slug": "sleezy_bountyhunting",
          "resource": "sleezy_bountyhunting",
          "name": "RedM Bounty Hunting System",
          "version": "1.0.0",
          "platform": "RedM",
          "badge": null,
          "summary": "Interactive frontier bounty board and mission system for RedM featuring tiered outlaw contracts, tracking zones, and capture/delivery payouts.",
          "features": [
            "Interactive town bounty boards with rotating Solo and Posse contracts",
            "Alive vs. defeated turn-in payout modifiers and reputation progression",
            "Built natively for VORP Core, RSG Core, and RedEM:RP"
          ],
          "frameworks": [
            "VORP Core",
            "RSG Core",
            "RedEM:RP"
          ],
          "inventories": [
            "vorp_inventory",
            "rsg-inventory"
          ],
          "dependencies": [
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Framework",
              "desc": "Auto-detects VORP, RSG, or RedEM:RP."
            },
            {
              "key": "Config.Boards",
              "desc": "Town bounty board coordinates and sheriff turn-in desks."
            },
            {
              "key": "Config.Contracts",
              "desc": "Configure outlaw tiers, camp locations, and reward scaling."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_blackjack",
          "resource": "sleezy_blackjack",
          "name": "RedM Saloon Blackjack",
          "version": "1.0.0",
          "platform": "RedM",
          "badge": null,
          "summary": "Synchronized frontier saloon blackjack tables for RedM using fictional in-game roleplay currency only.",
          "features": [
            "Interactive saloon table seating with synced card animations and dealer logic",
            "Configurable minimum/maximum fictional in-game currency table limits",
            "Strictly fictional RedM roleplay entertainment — zero real-world monetary value"
          ],
          "frameworks": [
            "VORP Core",
            "RSG Core",
            "RedEM:RP"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Tables",
              "desc": "Saloon table coordinates, seat offsets, and bet limits."
            },
            {
              "key": "Config.Currency",
              "desc": "Select framework cash account for fictional in-game wagers."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_beehives",
          "resource": "sleezy_beehives",
          "name": "RedM Apiary & Beekeeping",
          "version": "1.0.0",
          "platform": "RedM",
          "badge": null,
          "summary": "Placeable beekeeping apiaries for RedM with hive health, honey/beeswax harvesting, and persistent database storage.",
          "features": [
            "Place and tend wooden beehives anywhere within allowed rural zones",
            "Time-based honey and beeswax production persisted across restarts",
            "Configurable harvest tools, yield tables, and trader sales"
          ],
          "frameworks": [
            "VORP Core",
            "RSG Core",
            "RedEM:RP"
          ],
          "inventories": [
            "vorp_inventory",
            "rsg-inventory"
          ],
          "dependencies": [
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.MaxHivesPerPlayer",
              "desc": "Cap active placed beehives per character."
            },
            {
              "key": "Config.GrowthMinutes",
              "desc": "Configure harvest cycle duration and yield amounts."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_auctionhouse",
          "resource": "sleezy_auctionhouse",
          "name": "RedM Marketplace & Auction House",
          "version": "1.0.0",
          "platform": "RedM",
          "badge": null,
          "summary": "Player-driven frontier marketplace and timed auction house for trading goods, livestock supplies, and crafted items.",
          "features": [
            "Supports both Buy-Now listings and timed competitive player bidding",
            "Escrow-safe item and currency settlement even while sellers are offline",
            "Configurable listing fees, auction durations, and town clerk desks"
          ],
          "frameworks": [
            "VORP Core",
            "RSG Core",
            "RedEM:RP"
          ],
          "inventories": [
            "vorp_inventory",
            "rsg-inventory"
          ],
          "dependencies": [
            "oxmysql"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Clerks",
              "desc": "Town auction house desk coordinates and NPC models."
            },
            {
              "key": "Config.Fees",
              "desc": "Set listing fee percentage, max active auctions, and expiry hours."
            }
          ],
          "commands": [],
          "notes": []
        },
        {
          "slug": "sleezy_animations",
          "resource": "sleezy_animations",
          "name": "RedM Animation & Pose System",
          "version": "1.0.0",
          "platform": "RedM",
          "badge": null,
          "summary": "Lightweight RedM character animation and scenario browser with favorite hotkeys and prop poses.",
          "features": [
            "Curated frontier animations, sitting scenarios, and prop interactions",
            "Clean category search and quick-cancel keybind",
            "Compatible with VORP Core, RSG Core, RedEM:RP, and Standalone"
          ],
          "frameworks": [
            "VORP Core",
            "RSG Core",
            "RedEM:RP",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "None (Standalone)"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.OpenKey",
              "desc": "Keybind or command to open the RedM animation menu."
            },
            {
              "key": "Config.AllowInCombat",
              "desc": "Toggle whether animations are blocked during combat."
            }
          ],
          "commands": [],
          "notes": []
        }
      ]
    },
    {
      "id": "free",
      "name": "Free Scripts",
      "description": "Complimentary Sleezy Development FiveM scripts delivered free via Tebex & Cfx.re Keymaster.",
      "scripts": [
        {
          "slug": "sleezy_radio",
          "resource": "sleezy_radio",
          "name": "Advanced Radio System",
          "version": "2.4.2",
          "platform": "FiveM",
          "badge": "FREE",
          "summary": "Standalone-ready handheld radio built for pma-voice featuring restricted department channels, player-owned passworded frequencies, live draggable roster overlay, and custom transmit animations.",
          "features": [
            "Supports Public, Police, and EMS radio devices with role, ACE, and Discord ID eligibility",
            "Player-created custom frequencies with optional passwords and ownership caps",
            "Live draggable on-screen participant roster with real-time talking indicators and local mute",
            "Complete multi-framework bridge (QBox, QBCore, ESX, Standalone) + ox/qb/qs inventory support"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "ox_inventory",
            "qb-inventory",
            "qs-inventory",
            "ESX"
          ],
          "dependencies": [
            "pma-voice"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Devices",
              "desc": "Define radio items (radio, police_radio, ems_radio) and role/ACE/Discord eligibility."
            },
            {
              "key": "Config.Channels",
              "desc": "Configure pre-assigned department frequencies (PD 1-5, EMS 1-5)."
            },
            {
              "key": "Config.CustomChannels",
              "desc": "Toggle player-created frequencies, passwords, and maxOwnedPerPlayer."
            },
            {
              "key": "Config.Interface",
              "desc": "Customize accent color, device scale, and draggable roster overlay defaults."
            }
          ],
          "commands": [
            {
              "cmd": "/radio (F9)",
              "desc": "Opens the handheld Sleezy Radio interface."
            },
            {
              "cmd": "/radioleave",
              "desc": "Disconnects from your active radio frequency."
            },
            {
              "cmd": "/radioadmin [id] [freq]",
              "desc": "Moves a player to a frequency (ACE sleezyradio.admin)."
            },
            {
              "cmd": "/radiolist",
              "desc": "Lists active radio channels and participant counts (Staff)."
            }
          ],
          "notes": [
            {
              "kind": "info",
              "title": "pma-voice Required",
              "body": "Ensure pma-voice starts BEFORE sleezy_radio in server.cfg. For ox_inventory, keep client.export = \"sleezy_radio.useRadio\" on each radio item."
            }
          ]
        },
        {
          "slug": "sleezy_capturetheflag",
          "resource": "sleezy_capturetheflag",
          "name": "Advanced Capture the Flag",
          "version": "1.0.0",
          "platform": "FiveM",
          "badge": "FREE",
          "summary": "Fast-paced team Capture the Flag arena event with live score HUD, flag carrier markers, and configurable fictional in-game rewards.",
          "features": [
            "Configurable arena boundaries, team spawn points, and flag pedestals",
            "Real-time scoreboard HUD and carrier indicator blips",
            "Supports scheduled events or staff-triggered matches across all frameworks"
          ],
          "frameworks": [
            "QBox (qbx_core)",
            "QBCore (qb-core)",
            "ESX Legacy (es_extended)",
            "Standalone"
          ],
          "inventories": [
            "N/A"
          ],
          "dependencies": [
            "ox_lib"
          ],
          "configFile": "config.lua",
          "configKeys": [
            {
              "key": "Config.Arenas",
              "desc": "Define map arenas, team spawns, and flag coordinates."
            },
            {
              "key": "Config.Match",
              "desc": "Set score-to-win, round timer, and fictional in-game participation rewards."
            }
          ],
          "commands": [],
          "notes": []
        }
      ]
    }
  ]
};
