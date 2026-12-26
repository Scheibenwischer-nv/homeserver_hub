/**
 * HOMESERVER DASHBOARD - FRONTEND LOGIC
 */

const TRANSLATIONS = {
  de: {
    // Header & Stats
    app_title: "HomeServer Hub",
    app_subtitle: "Live Status & Link-Verzeichnis",
    stats_total: "Gesamt:",
    stats_online: "Online:",
    stats_offline: "Offline:",
    tooltip_scan: "Lokales Netzwerk nach Diensten durchsuchen",
    btn_scan: "Netzwerk scannen",
    tooltip_refresh: "Status jetzt aktualisieren",
    btn_refresh: "Jetzt prüfen",
    tooltip_updates: "Auf neue Software-Updates prüfen",
    btn_updates: "Updates prüfen",
    tooltip_backups: "3-2-1 Backup-Status & 10-Tage-Historie öffnen",
    btn_backups: "Backups",
    backups_back_btn: "Zurück zum Dashboard",
    backups_page_title: "3-2-1 Backup-Center & 10-Tage-Übersicht",
    backups_page_subtitle: "Visuelle Überwachung aller Backups auf Server .97, OMV .251, Home Assistant (.204) & Strato Cloud VPS",
    backups_refresh_btn: "Backups aktualisieren",
    tooltip_settings: "Kategorien verwalten",
    btn_settings: "Einstellungen",
    tooltip_help: "Hilfe & Anleitung anzeigen",
    btn_help: "Hilfe",
    btn_add_server: "Server hinzufügen",
    loading_servers: "Lade Server...",
    footer_text: "Automatische Aktualisierung alle 30 Sekunden. Entworfen für deinen Homeserver.",
    
    // Status & Cards
    status_online: "Online",
    status_offline: "Offline",
    status_paused: "Pausiert",
    status_checking: "Prüft...",
    status_never: "Nie",
    status_no_response: "Keine Antwort",
    tooltip_favorite_add: "Als Favorit markieren",
    tooltip_favorite_remove: "Als Favorit entfernen",
    tooltip_pause: "Überwachung pausieren (Wartungsmodus)",
    tooltip_resume: "Überwachung fortsetzen",
    tooltip_edit: "Bearbeiten",
    tooltip_delete: "Löschen",
    favorites_title: "Favoriten",
    empty_servers_text: "Noch keine Server eingerichtet.",
    btn_add_first_server: "Ersten Server hinzufügen",
    fallback_category: "Sonstige",
    
    // Add/Edit Dialog
    dialog_add_title: "Server hinzufügen",
    dialog_edit_title: "Server bearbeiten",
    label_server_name: "Server-Name",
    placeholder_server_name: "z. B. Plex Media Server",
    label_server_url: "URL / IP-Adresse",
    placeholder_server_url: "z. B. http://192.168.1.100:32400",
    help_server_url: "Mit http:// oder https:// (z. B. https://plex.tv)",
    label_category: "Kategorie",
    label_ignore_updates: "Von Update-Prüfung ausschließen (Nicht updaten)",
    btn_cancel: "Abbrechen",
    btn_save: "Speichern",
    
    // Settings Dialog - General
    settings_title: "Einstellungen & Hilfe",
    tab_categories: "Kategorien",
    tab_telegram: "Telegram",
    tab_help: "Hilfe & Anleitung",
    btn_close: "Schließen",
    btn_save_changes: "Änderungen speichern",
    btn_saving: "Speichert...",
    
    // Settings - Categories Tab
    add_category_title: "Kategorie hinzufügen",
    placeholder_new_cat: "z. B. Smart Home",
    help_new_cat: "Wähle ein passendes Icon für deine Kategorie.",
    existing_categories_title: "Bestehende Kategorien",
    
    // Settings - Telegram Tab
    telegram_notifications_title: "Telegram Benachrichtigungen",
    telegram_notifications_desc: "Lass dich sofort per Telegram informieren, wenn ein überwachter Server offline geht.",
    telegram_enable_label: "Ausfall-Benachrichtigungen aktivieren",
    telegram_weekly_updates_label: "Wöchentlichen Server-Update-Bericht senden (GitHub Releases)",
    telegram_token_label: "Telegram Bot-Token",
    placeholder_telegram_token: "z. B. 123456789:ABCdefGhIJK...",
    telegram_chatid_label: "Deine Chat-ID",
    placeholder_telegram_chatid: "z. B. 987654321",
    telegram_test_btn: "Verbindung testen",
    telegram_testing_btn: "Sende Test...",
    telegram_check_updates_btn: "Updates jetzt prüfen",
    telegram_checking_updates_btn: "Prüfe Releases...",
    alert_updates_check_success: "Update-Prüfung abgeschlossen ({count} Dienste geprüft). Der Bericht wurde per Telegram gesendet!",
    alert_updates_check_no_telegram: "Update-Prüfung abgeschlossen ({count} Dienste geprüft). Hinweis: Aktiviere Telegram, um den Bericht aufs Handy zu erhalten.",
    alert_updates_check_error: "Fehler bei der Update-Prüfung.",
    updates_dialog_title: "Server-Updates (GitHub Releases)",
    updates_status_checking: "Prüfe GitHub-Releases deiner eingetragenen Server...",
    updates_status_summary: "{count} Dienste geprüft • {newCount} neue(s) Update(s) • {excludedCount} ausgeschlossen",
    updates_telegram_sent_hint: "📲 Bericht wurde zusätzlich per Telegram gesendet.",
    updates_badge_new: "🆕 Neues Update",
    updates_badge_current: "✅ Aktuellste Version",
    updates_badge_installed: "✅ Aktuell installiert",
    updates_badge_excluded: "🔒 Ausgeschlossen (Nicht updaten)",
    updates_btn_release_notes: "Release Notes",
    updates_btn_start_update: "Update starten",
    updates_btn_already_updated: "Bereits aktuell",
    updates_btn_updating: "Aktualisiere...",
    updates_btn_rollback: "Letzte Version",
    updates_btn_rolling_back: "Stelle wieder her...",
    updates_confirm_update: "Möchtest du den Docker-Container \"{container}\" ({name}) jetzt auf das neueste Image aktualisieren?\n\nDas aktuelle Image wird vorher automatisch als Backup für ein 1-Klick-Rollback gesichert.",
    updates_confirm_rollback: "Möchtest du den Container \"{container}\" ({name}) wirklich auf die zuletzt gesicherte Version zurücksetzen?",
    updates_update_success: "✅ \"{name}\" (Container: {container}) wurde erfolgreich aktualisiert! Ein Rollback-Backup der vorherigen Version wurde angelegt.",
    updates_rollback_success: "⏪ \"{name}\" (Container: {container}) wurde erfolgreich auf die vorherige Version zurückgesetzt!",
    updates_action_error: "Fehler: {error}",
    updates_empty_text: "Keine unterstützten GitHub-Dienste in deiner Serverliste gefunden.",
    btn_recheck_updates: "Erneut prüfen",
    
    // Settings - Help Tab
    help_intro: "Willkommen beim <strong>HomeServer Hub</strong>! Hier findest du eine einfache Schritt-für-Schritt-Anleitung, wie du deine Geräte verwaltest und Benachrichtigungen einrichtest.",
    help_sec1_title: "<i class=\"fa-solid fa-play\"></i> 1. Erste Schritte",
    help_sec1_desc: "Das Dashboard prüft alle 30 Sekunden automatisch den Status deiner Geräte. Drücke auf <strong>„Jetzt prüfen“</strong> im Header, um einen manuellen Check auszulösen.",
    help_sec2_title: "<i class=\"fa-solid fa-magnifying-glass\"></i> 2. Geräte suchen (Netzwerk-Scan)",
    help_sec2_desc1: "Du musst Adressen nicht manuell eintippen! Klicke oben auf <strong>„Netzwerk scannen“</strong> und dann auf <strong>„Scan starten“</strong>.",
    help_sec2_desc2: "Wähle nach dem Scan die gefundenen Dienste (wie Home Assistant, Plex oder Docker-Container) aus und importiere sie mit einem Klick.",
    help_sec3_title: "<i class=\"fa-solid fa-bell\"></i> 3. Telegram-Ausfallwarnung einrichten",
    help_sec3_desc: "Du kannst dich per Telegram informieren lassen, wenn ein Server offline geht. So erstellst du den dafür nötigen Bot:",
    help_sec3_a_title: "A. Bot erstellen (Bot-Token erhalten):",
    help_sec3_a_li1: "Suche in Telegram nach dem Kontakt <strong>@BotFather</strong> (offizielles Profil mit blauem Haken).",
    help_sec3_a_li2: "Sende ihm den Befehl <code>/newbot</code>.",
    help_sec3_a_li3: "Gib einen Anzeigenamen ein (z. B. <i>Mein Server Wächter</i>).",
    help_sec3_a_li4: "Gib einen Benutzernamen ein, der auf <i>bot</i> endet (z. B. <i>mein_waechter_hub_bot</i>).",
    help_sec3_a_li5: "Kopiere das angezeigte <strong>Token</strong> (z. B. <code>123456789:ABCdefGh...</code>).",
    help_sec3_b_title: "B. Deine Chat-ID ermitteln:",
    help_sec3_b_li1: "Suche in Telegram nach dem Kontakt <strong>@userinfobot</strong>.",
    help_sec3_b_li2: "Klicke auf <strong>Start</strong>. Er sendet dir sofort deine ID-Nummer zurück (z. B. <code>987654321</code>).",
    help_sec3_c_title: "C. Im Dashboard speichern:",
    help_sec3_c_desc: "Wähle oben den Tab <strong>„Telegram“</strong>, trage Bot-Token und Chat-ID ein, klicke auf <strong>„Verbindung testen“</strong> und speichere danach die Änderungen.",
    help_sec4_title: "<i class=\"fa-solid fa-star\"></i> 4. Favoriten &amp; Einklappen",
    help_sec4_fav_desc: "<strong>Favoriten:</strong> Klicke auf den Stern oben links einer Kachel. Sie wird dann ganz oben im Schnellzugriff-Bereich angeheftet.",
    help_sec4_collapse_desc: "<strong>Einklappen:</strong> Klicke auf den Titel einer Kategorie (z. B. „Media“), um sie einzuklappen. Der Zustand wird automatisch gespeichert.",
    
    // Scanner Dialog
    scan_dialog_title: "Netzwerk scannen",
    scan_status_ready: "Scan bereit. Klicke auf \"Scan starten\".",
    scan_status_scanning: "Suche nach aktiven Geräten und Diensten... Bitte warten (ca. 5-10 Sekunden).",
    scan_status_finished: "Scan abgeschlossen! Subnetz {subnet}.x durchsucht. {count} Dienst(e)/Container gefunden.",
    scan_status_error: "Fehler beim Scannen des Netzwerks.",
    scan_select_all: "Alle auswählen",
    scan_info_desc: "Es wird dein lokales IP-Subnetz nach typischen Homeserver-Webdiensten (Home Assistant, Plex, Synology, Proxmox etc. sowie Docker-Containern) gescannt.",
    scan_info_scanning: "Subnetz wird gescannt. Ports werden geprüft...",
    scan_no_services: "Keine aktiven Webdienste gefunden.",
    scan_no_services_help: "Gescannte Ports: 80, 443, 8080, 8123 (Home Assistant), 32400 (Plex), 8006 (Proxmox), 9000 (Portainer), 5001 (Synology), 2375 (Docker)",
    btn_start_scan: "Scan starten",
    btn_start_scan_loading: "Scanne...",
    btn_start_scan_again: "Erneut scannen",
    btn_import_selected: "Ausgewählte hinzufügen",
    btn_import_selected_loading: "Hinzufügen...",
    
    // JS Alerts & Confirms
    alert_delete_server: "Möchtest du den Server \"{name}\" wirklich löschen?",
    alert_delete_server_error: "Fehler beim Löschen des Servers.",
    alert_save_favorite_error: "Fehler beim Speichern des Favoriten-Status.",
    alert_save_server_error: "Fehler beim Speichern des Servers.",
    alert_telegram_test_empty: "Bitte gib zuerst Bot-Token und Chat-ID ein!",
    alert_telegram_test_success: "Erfolg! Testnachricht gesendet. Bitte prüfe Telegram auf deinem Handy.",
    alert_telegram_test_error: "Fehler: {error}",
    alert_telegram_test_network_error: "Testnachricht fehlgeschlagen. Netzwerkfehler.",
    alert_cat_name_empty: "Name darf nicht leer sein!",
    alert_cat_exists: "Eine Kategorie mit diesem Namen existiert bereits!",
    alert_cat_delete_confirm: "Möchtest du die Kategorie \"{name}\" wirklich löschen?",
    alert_save_settings_error: "Fehler beim Speichern der Einstellungen: {error}",
    alert_backend_connection_failed: "Verbindung zum Server-Backend fehlgeschlagen.",
    btn_retry: "Erneut versuchen",
    
    // Icon Descriptions
    icon_smarthome: "Smart Home (Haus-Signal)",
    icon_media: "Medien / Streaming (Film)",
    icon_network: "Netzwerk (Kabelnetz)",
    icon_nas: "Speicher / NAS (Festplatte)",
    icon_dev: "Entwicklung (Code)",
    icon_tools: "Werkzeuge / Sonstiges (Schraubenschlüssel)",
    icon_security: "Sicherheit / Firewall (Schild)",
    icon_infra: "Infrastruktur (Server)",
    icon_db: "Datenbank (Datenbank-Symbol)",
    icon_cloud: "Cloud / Sync (Wolke)",
    icon_gaming: "Gaming (Gamepad)",
    icon_terminal: "Terminal / CLI (Terminal)",
    icon_monitoring: "Überwachung (Diagramm)",
    icon_music: "Musik / Audio (Note)",
    icon_docs: "Dokumente / Wiki (Buch)",
    icon_mail: "E-Mail / Kommunikation (Brief)",
    icon_downloads: "Downloads (Download-Pfeil)",
    
    // Google Material Icons (DE)
    icon_google_home: "Material: Startseite (Home)",
    icon_google_dns: "Material: DNS / Server",
    icon_google_router: "Material: Router / Netzwerk",
    icon_google_settings: "Material: Einstellungen",
    icon_google_folder: "Material: Ordner",
    icon_google_storage: "Material: NAS / Festplatte",
    icon_google_dev_board: "Material: Raspberry Pi / Board",
    icon_google_tools: "Material: Werkzeuge",
    icon_google_security: "Material: Sicherheit / Shield",
    icon_google_terminal: "Material: Terminal / CLI",
    icon_google_monitoring: "Material: Überwachung / Analytics",
    icon_google_audio: "Material: Audio / Lautsprecher",
    icon_google_docs: "Material: Dokumente / Wiki",
    icon_google_mail: "Material: E-Mail / Post",
    icon_google_downloads: "Material: Downloads",
    icon_google_gaming: "Material: Gaming / Konsole"
  },
  en: {
    // Header & Stats
    app_title: "HomeServer Hub",
    app_subtitle: "Live Status & Link Directory",
    stats_total: "Total:",
    stats_online: "Online:",
    stats_offline: "Offline:",
    tooltip_scan: "Scan local network for services",
    btn_scan: "Scan Network",
    tooltip_refresh: "Refresh status now",
    btn_refresh: "Check Now",
    tooltip_updates: "Check for new software updates",
    btn_updates: "Check Updates",
    tooltip_backups: "Open 3-2-1 Backup Status & 10-Day History",
    btn_backups: "Backups",
    backups_back_btn: "Back to Dashboard",
    backups_page_title: "3-2-1 Backup Center & 10-Day History",
    backups_page_subtitle: "Visual monitoring of all backups across Server .97, OMV .251, Home Assistant (.204) & Strato Cloud VPS",
    backups_refresh_btn: "Refresh Backups",
    tooltip_settings: "Manage categories",
    btn_settings: "Settings",
    tooltip_help: "Show Help & Instructions",
    btn_help: "Help",
    btn_add_server: "Add Server",
    loading_servers: "Loading servers...",
    footer_text: "Automatic update every 30 seconds. Designed for your home server.",
    
    // Status & Cards
    status_online: "Online",
    status_offline: "Offline",
    status_paused: "Paused",
    status_checking: "Checking...",
    status_never: "Never",
    status_no_response: "No response",
    tooltip_favorite_add: "Mark as favorite",
    tooltip_favorite_remove: "Remove from favorites",
    tooltip_pause: "Pause monitoring (Maintenance mode)",
    tooltip_resume: "Resume monitoring",
    tooltip_edit: "Edit",
    tooltip_delete: "Delete",
    favorites_title: "Favorites",
    empty_servers_text: "No servers set up yet.",
    btn_add_first_server: "Add First Server",
    fallback_category: "Other",
    
    // Add/Edit Dialog
    dialog_add_title: "Add Server",
    dialog_edit_title: "Edit Server",
    label_server_name: "Server Name",
    placeholder_server_name: "e.g. Plex Media Server",
    label_server_url: "URL / IP Address",
    placeholder_server_url: "e.g. http://192.168.1.100:32400",
    help_server_url: "With http:// or https:// (e.g. https://plex.tv)",
    label_category: "Category",
    label_ignore_updates: "Exclude from update checks (Do not update)",
    btn_cancel: "Cancel",
    btn_save: "Save",
    
    // Settings Dialog - General
    settings_title: "Settings & Help",
    tab_categories: "Categories",
    tab_telegram: "Telegram",
    tab_help: "Help & Instructions",
    btn_close: "Close",
    btn_save_changes: "Save Changes",
    btn_saving: "Saving...",
    
    // Settings - Categories Tab
    add_category_title: "Add Category",
    placeholder_new_cat: "e.g. Smart Home",
    help_new_cat: "Choose a suitable icon for your category.",
    existing_categories_title: "Existing Categories",
    
    // Settings - Telegram Tab
    telegram_notifications_title: "Telegram Notifications",
    telegram_notifications_desc: "Get notified immediately via Telegram if a monitored server goes offline.",
    telegram_enable_label: "Enable offline notifications",
    telegram_weekly_updates_label: "Send weekly server update report (GitHub Releases)",
    telegram_token_label: "Telegram Bot Token",
    placeholder_telegram_token: "e.g. 123456789:ABCdefGhIJK...",
    telegram_chatid_label: "Your Chat ID",
    placeholder_telegram_chatid: "e.g. 987654321",
    telegram_test_btn: "Test Connection",
    telegram_testing_btn: "Sending Test...",
    telegram_check_updates_btn: "Check Updates Now",
    telegram_checking_updates_btn: "Checking Releases...",
    alert_updates_check_success: "Update check completed ({count} services checked). The report was sent via Telegram!",
    alert_updates_check_no_telegram: "Update check completed ({count} services checked). Note: Enable Telegram to receive the report on your phone.",
    alert_updates_check_error: "Error checking for updates.",
    updates_dialog_title: "Server Updates (GitHub Releases)",
    updates_status_checking: "Checking GitHub releases for your registered servers...",
    updates_status_summary: "{count} services checked • {newCount} new update(s) • {excludedCount} excluded",
    updates_telegram_sent_hint: "📲 Report was also sent via Telegram.",
    updates_badge_new: "🆕 New Update",
    updates_badge_current: "✅ Latest Release",
    updates_badge_installed: "✅ Up to Date (Installed)",
    updates_badge_excluded: "🔒 Excluded (Do not update)",
    updates_btn_release_notes: "Release Notes",
    updates_btn_start_update: "Start Update",
    updates_btn_already_updated: "Up to Date",
    updates_btn_updating: "Updating...",
    updates_btn_rollback: "Previous Version",
    updates_btn_rolling_back: "Restoring...",
    updates_confirm_update: "Do you want to update Docker container \"{container}\" ({name}) to the latest image now?\n\nThe current image will be backed up automatically for 1-click rollback.",
    updates_confirm_rollback: "Do you really want to roll back container \"{container}\" ({name}) to the previously saved version?",
    updates_update_success: "✅ \"{name}\" (Container: {container}) was updated successfully! A rollback snapshot was saved.",
    updates_rollback_success: "⏪ \"{name}\" (Container: {container}) was rolled back to the previous version!",
    updates_action_error: "Error: {error}",
    updates_empty_text: "No supported GitHub services found in your server list.",
    btn_recheck_updates: "Check Again",
    
    // Settings - Help Tab
    help_intro: "Welcome to the <strong>HomeServer Hub</strong>! Here you will find a simple step-by-step guide on how to manage your devices and set up notifications.",
    help_sec1_title: "<i class=\"fa-solid fa-play\"></i> 1. Getting Started",
    help_sec1_desc: "The dashboard automatically checks the status of your devices every 30 seconds. Press <strong>\"Check Now\"</strong> in the header to trigger a manual check.",
    help_sec2_title: "<i class=\"fa-solid fa-magnifying-glass\"></i> 2. Scan Devices (Network Scan)",
    help_sec2_desc1: "You don't need to type addresses manually! Click <strong>\"Scan Network\"</strong> at the top and then <strong>\"Start Scan\"</strong>.",
    help_sec2_desc2: "After the scan, select the found services (like Home Assistant, Plex, or Docker containers) and import them with one click.",
    help_sec3_title: "<i class=\"fa-solid fa-bell\"></i> 3. Set Up Telegram Downtime Warning",
    help_sec3_desc: "You can be notified via Telegram if a server goes offline. Here is how to create the necessary bot:",
    help_sec3_a_title: "A. Create Bot (Get Bot Token):",
    help_sec3_a_li1: "Search for the contact <strong>@BotFather</strong> in Telegram (official profile with a blue checkmark).",
    help_sec3_a_li2: "Send him the command <code>/newbot</code>.",
    help_sec3_a_li3: "Enter a display name (e.g., <i>My Server Guardian</i>).",
    help_sec3_a_li4: "Enter a username that ends in <i>bot</i> (e.g., <i>my_guardian_hub_bot</i>).",
    help_sec3_a_li5: "Copy the displayed <strong>token</strong> (e.g., <code>123456789:ABCdefGh...</code>).",
    help_sec3_b_title: "B. Determine Your Chat ID:",
    help_sec3_b_li1: "Search for the contact <strong>@userinfobot</strong> in Telegram.",
    help_sec3_b_li2: "Click <strong>Start</strong>. It will immediately send you your ID number (e.g., <code>987654321</code>).",
    help_sec3_c_title: "C. Save in the Dashboard:",
    help_sec3_c_desc: "Select the <strong>\"Telegram\"</strong> tab above, enter the Bot Token and Chat ID, click <strong>\"Test Connection\"</strong>, and then save the changes.",
    help_sec4_title: "<i class=\"fa-solid fa-star\"></i> 4. Favorites &amp; Collapse",
    help_sec4_fav_desc: "<strong>Favorites:</strong> Click the star in the top-left corner of a tile. It will be pinned to the quick access area at the very top.",
    help_sec4_collapse_desc: "<strong>Collapse:</strong> Click the title of a category (e.g., \"Media\") to collapse it. The state is saved automatically.",
    
    // Scanner Dialog
    scan_dialog_title: "Scan Network",
    scan_status_ready: "Scan ready. Click \"Start Scan\".",
    scan_status_scanning: "Searching for active devices and services... Please wait (approx. 5-10 seconds).",
    scan_status_finished: "Scan finished! Subnet {subnet}.x scanned. {count} service(s)/container found.",
    scan_status_error: "Error scanning network.",
    scan_select_all: "Select all",
    scan_info_desc: "Your local IP subnet will be scanned for typical home server web services (Home Assistant, Plex, Synology, Proxmox, etc. as well as Docker containers).",
    scan_info_scanning: "Subnet is being scanned. Ports are being checked...",
    scan_no_services: "No active web services found.",
    scan_no_services_help: "Scanned ports: 80, 443, 8080, 8123 (Home Assistant), 32400 (Plex), 8006 (Proxmox), 9000 (Portainer), 5001 (Synology), 2375 (Docker)",
    btn_start_scan: "Start Scan",
    btn_start_scan_loading: "Scanning...",
    btn_start_scan_again: "Scan Again",
    btn_import_selected: "Add Selected",
    btn_import_selected_loading: "Adding...",
    
    // JS Alerts & Confirms
    alert_delete_server: "Are you sure you want to delete server \"{name}\"?",
    alert_delete_server_error: "Error deleting server.",
    alert_save_favorite_error: "Error saving favorite status.",
    alert_save_server_error: "Error saving server.",
    alert_telegram_test_empty: "Please enter Bot Token and Chat ID first!",
    alert_telegram_test_success: "Success! Test message sent. Please check Telegram on your phone.",
    alert_telegram_test_error: "Error: {error}",
    alert_telegram_test_network_error: "Test message failed. Network error.",
    alert_cat_name_empty: "Name cannot be empty!",
    alert_cat_exists: "A category with this name already exists!",
    alert_cat_delete_confirm: "Are you sure you want to delete category \"{name}\"?",
    alert_save_settings_error: "Error saving settings: {error}",
    alert_backend_connection_failed: "Connection to server backend failed.",
    btn_retry: "Try again",
    
    // Icon Descriptions
    icon_smarthome: "Smart Home (House Signal)",
    icon_media: "Media / Streaming (Film)",
    icon_network: "Network (Wired)",
    icon_nas: "Storage / NAS (Hard Drive)",
    icon_dev: "Development (Code)",
    icon_tools: "Tools / Other (Wrench)",
    icon_security: "Security / Firewall (Shield)",
    icon_infra: "Infrastructure (Server)",
    icon_db: "Database (Database)",
    icon_cloud: "Cloud / Sync (Cloud)",
    icon_gaming: "Gaming (Gamepad)",
    icon_terminal: "Terminal / CLI (Terminal)",
    icon_monitoring: "Monitoring (Chart)",
    icon_music: "Music / Audio (Note)",
    icon_docs: "Documents / Wiki (Book)",
    icon_mail: "Email / Communication (Letter)",
    icon_downloads: "Downloads (Download Arrow)",
    
    // Google Material Icons (EN)
    icon_google_home: "Material: Home",
    icon_google_dns: "Material: DNS / Server",
    icon_google_router: "Material: Router / Network",
    icon_google_settings: "Material: Settings",
    icon_google_folder: "Material: Folder",
    icon_google_storage: "Material: NAS / Storage",
    icon_google_dev_board: "Material: Board / Raspberry Pi",
    icon_google_tools: "Material: Tools",
    icon_google_security: "Material: Security / Shield",
    icon_google_terminal: "Material: Terminal / CLI",
    icon_google_monitoring: "Material: Monitoring / Analytics",
    icon_google_audio: "Material: Audio / Speaker",
    icon_google_docs: "Material: Documents / Wiki",
    icon_google_mail: "Material: Email",
    icon_google_downloads: "Material: Downloads",
    icon_google_gaming: "Material: Gaming / Console"
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const bgCanvas = document.getElementById('bg-canvas');
  const tilesGrid = document.getElementById('tiles-grid');
  const btnRefresh = document.getElementById('btn-refresh');
  const btnHeaderUpdates = document.getElementById('btn-header-updates');
  const btnAddServer = document.getElementById('btn-add-server');
  
  // Stats Elements
  const statsTotal = document.getElementById('stats-total');
  const statsOnline = document.getElementById('stats-online');
  const statsOffline = document.getElementById('stats-offline');

  // Dialog Elements
  const serverDialog = document.getElementById('server-dialog');
  const btnCloseDialog = document.getElementById('btn-close-dialog');
  const btnCancelDialog = document.getElementById('btn-cancel-dialog');
  const serverForm = document.getElementById('server-form');
  const dialogTitle = document.getElementById('dialog-title');
  
  // Form Inputs
  const inputId = document.getElementById('server-id');
  const inputName = document.getElementById('server-name');
  const inputUrl = document.getElementById('server-url');
  const inputCategory = document.getElementById('server-category');
  const inputIgnoreUpdates = document.getElementById('server-ignore-updates');

  // Scanner DOM Elements
  const btnScan = document.getElementById('btn-scan');
  const scanDialog = document.getElementById('scan-dialog');
  const btnCloseScanDialog = document.getElementById('btn-close-scan-dialog');
  const btnCancelScan = document.getElementById('btn-cancel-scan');
  const btnStartScan = document.getElementById('btn-start-scan');
  const scanStatusText = document.getElementById('scan-status-text');
  const scanProgressContainer = document.getElementById('scan-progress-container');
  const scanProgressBar = document.getElementById('scan-progress-bar');
  const scanResultsArea = document.getElementById('scan-results-area');

  // New Select-All & Batch-Import DOM elements
  const scanSelectAllBar = document.getElementById('scan-select-all-bar');
  const chkSelectAll = document.getElementById('chk-select-all');
  const selectedCountText = document.getElementById('selected-count');
  const totalScannedCountText = document.getElementById('total-scanned-count');
  const btnImportSelected = document.getElementById('btn-import-selected');

  // Settings DOM Elements
  const settingsDialog = document.getElementById('settings-dialog');
  const btnSettings = document.getElementById('btn-settings');
  const btnCloseSettingsDialog = document.getElementById('btn-close-settings-dialog');
  const btnCancelSettings = document.getElementById('btn-cancel-settings');
  const btnSaveSettings = document.getElementById('btn-save-settings');
  const addCategoryForm = document.getElementById('add-category-form');
  const categoriesListArea = document.getElementById('categories-list-area');
  const newCatNameInput = document.getElementById('new-cat-name');
  const newCatIconInput = document.getElementById('new-cat-icon');
  const newCatColorInput = document.getElementById('new-cat-color');
  const telegramEnabled = document.getElementById('telegram-enabled');
  const telegramWeeklyUpdates = document.getElementById('telegram-weekly-updates');
  const telegramToken = document.getElementById('telegram-token');
  const telegramChatId = document.getElementById('telegram-chatid');
  const btnTestTelegram = document.getElementById('btn-test-telegram');
  const btnCheckUpdates = document.getElementById('btn-check-updates');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  // Help Button
  const btnHelp = document.getElementById('btn-help');

  // Updates Dialog DOM Elements
  const updatesDialog = document.getElementById('updates-dialog');
  const btnCloseUpdatesDialog = document.getElementById('btn-close-updates-dialog');
  const btnCancelUpdates = document.getElementById('btn-cancel-updates');
  const btnRecheckUpdates = document.getElementById('btn-recheck-updates');
  const updatesStatusText = document.getElementById('updates-status-text');
  const updatesProgressContainer = document.getElementById('updates-progress-container');
  const updatesProgressBar = document.getElementById('updates-progress-bar');
  const updatesResultsArea = document.getElementById('updates-results-area');

  // State
  let servers = [];
  let scannedServices = [];
  let categories = [];
  let localCategoriesCopy = [];
  let editingCategoryIndex = null;

  const PREDEFINED_ICONS = [
    { class: 'fa-house-signal', key: 'icon_smarthome' },
    { class: 'fa-film', key: 'icon_media' },
    { class: 'fa-network-wired', key: 'icon_network' },
    { class: 'fa-hard-drive', key: 'icon_nas' },
    { class: 'fa-code', key: 'icon_dev' },
    { class: 'fa-screwdriver-wrench', key: 'icon_tools' },
    { class: 'fa-shield-halved', key: 'icon_security' },
    { class: 'fa-server', key: 'icon_infra' },
    { class: 'fa-database', key: 'icon_db' },
    { class: 'fa-cloud', key: 'icon_cloud' },
    { class: 'fa-gamepad', key: 'icon_gaming' },
    { class: 'fa-terminal', key: 'icon_terminal' },
    { class: 'fa-chart-line', key: 'icon_monitoring' },
    { class: 'fa-music', key: 'icon_music' },
    { class: 'fa-book-open', key: 'icon_docs' },
    { class: 'fa-envelope', key: 'icon_mail' },
    { class: 'fa-download', key: 'icon_downloads' },
    
    // Google Material Icons (isMaterial flags used to distinguish)
    { class: 'home', key: 'icon_google_home' },
    { class: 'dns', key: 'icon_google_dns' },
    { class: 'router', key: 'icon_google_router' },
    { class: 'settings', key: 'icon_google_settings' },
    { class: 'folder', key: 'icon_google_folder' },
    { class: 'storage', key: 'icon_google_storage' },
    { class: 'developer_board', key: 'icon_google_dev_board' },
    { class: 'build', key: 'icon_google_tools' },
    { class: 'shield', key: 'icon_google_security' },
    { class: 'terminal', key: 'icon_google_terminal' },
    { class: 'monitoring', key: 'icon_google_monitoring' },
    { class: 'volume_up', key: 'icon_google_audio' },
    { class: 'description', key: 'icon_google_docs' },
    { class: 'email', key: 'icon_google_mail' },
    { class: 'download', key: 'icon_google_downloads' },
    { class: 'videogame_asset', key: 'icon_google_gaming' }
  ];

  // Language (i18n) setup
  let currentLang = localStorage.getItem('lang') || 'de';

  function translate(key, replaces = {}) {
    const langDict = TRANSLATIONS[currentLang] || TRANSLATIONS['de'];
    let text = langDict[key] || TRANSLATIONS['de'][key] || key;
    
    // Replace placeholders like {name} or {count} or {subnet}
    Object.keys(replaces).forEach(replaceKey => {
      text = text.replace(new RegExp(`{${replaceKey}}`, 'g'), replaces[replaceKey]);
    });
    
    return text;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    // Update active class on buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Translate all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key.startsWith('help_sec') || key === 'help_intro') {
        el.innerHTML = translate(key);
      } else {
        el.textContent = translate(key);
      }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', translate(key));
    });

    // Translate titles (tooltips)
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', translate(key));
    });
  }

  function populateIconSelect(selectElement, selectedValue = '') {
    selectElement.innerHTML = '';
    PREDEFINED_ICONS.forEach(icon => {
      const option = document.createElement('option');
      option.value = icon.class;
      option.textContent = translate(icon.key);
      if (icon.class === selectedValue) {
        option.selected = true;
      }
      selectElement.appendChild(option);
    });
  }

  // ==========================================================================
  // 1. Wabernder Hintergrund (Canvas Fluid Animation)
  // ==========================================================================
  const ctx = bgCanvas.getContext('2d');
  let animationFrameId;

  // Anpassung der Canvas-Größe
  function resizeCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Blob Definitionen für die Waber-Animation
  const blobs = [
    {
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.min(bgCanvas.width, bgCanvas.height) * 0.25,
      baseRadius: Math.min(bgCanvas.width, bgCanvas.height) * 0.25,
      pulseSpeed: 0.001,
      pulsePhase: Math.random() * Math.PI,
      color: 'rgba(139, 92, 246, 0.15)' // Weiches Violett
    },
    {
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.min(bgCanvas.width, bgCanvas.height) * 0.3,
      baseRadius: Math.min(bgCanvas.width, bgCanvas.height) * 0.3,
      pulseSpeed: 0.0008,
      pulsePhase: Math.random() * Math.PI,
      color: 'rgba(6, 182, 212, 0.12)' // Weiches Cyan
    },
    {
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.min(bgCanvas.width, bgCanvas.height) * 0.2,
      baseRadius: Math.min(bgCanvas.width, bgCanvas.height) * 0.2,
      pulseSpeed: 0.0015,
      pulsePhase: Math.random() * Math.PI,
      color: 'rgba(236, 72, 153, 0.08)' // Weiches Rosa
    },
    {
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.min(bgCanvas.width, bgCanvas.height) * 0.28,
      baseRadius: Math.min(bgCanvas.width, bgCanvas.height) * 0.28,
      pulseSpeed: 0.0006,
      pulsePhase: Math.random() * Math.PI,
      color: 'rgba(79, 70, 229, 0.1)' // Weiches Indigo
    }
  ];

  function drawAnimation() {
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    
    // Dunkler Basis-Verlauf
    const baseGradient = ctx.createRadialGradient(
      bgCanvas.width / 2, bgCanvas.height / 2, 0,
      bgCanvas.width / 2, bgCanvas.height / 2, Math.max(bgCanvas.width, bgCanvas.height)
    );
    baseGradient.addColorStop(0, '#0c0a21');
    baseGradient.addColorStop(1, '#04030a');
    ctx.fillStyle = baseGradient;
    ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

    // Blobs zeichnen und animieren
    blobs.forEach(blob => {
      // Position aktualisieren
      blob.x += blob.vx;
      blob.y += blob.vy;

      // Pulse-Effekt auf Radius
      blob.pulsePhase += blob.pulseSpeed;
      blob.radius = blob.baseRadius + Math.sin(blob.pulsePhase) * (blob.baseRadius * 0.15);

      // An den Rändern abprallen (weich umkehren)
      if (blob.x - blob.radius < 0) {
        blob.x = blob.radius;
        blob.vx *= -1;
      } else if (blob.x + blob.radius > bgCanvas.width) {
        blob.x = bgCanvas.width - blob.radius;
        blob.vx *= -1;
      }

      if (blob.y - blob.radius < 0) {
        blob.y = blob.radius;
        blob.vy *= -1;
      } else if (blob.y + blob.radius > bgCanvas.height) {
        blob.y = bgCanvas.height - blob.radius;
        blob.vy *= -1;
      }

      // Blob als weichen Gradienten zeichnen
      const radGrad = ctx.createRadialGradient(
        blob.x, blob.y, 0,
        blob.x, blob.y, blob.radius
      );
      
      // Weicher Farbübergang für wabernden Effekt
      radGrad.addColorStop(0, blob.color);
      radGrad.addColorStop(0.5, blob.color.replace(/[\d\.]+\)$/, '0.04)'));
      radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.beginPath();
      ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
      ctx.fillStyle = radGrad;
      ctx.fill();
    });

    animationFrameId = requestAnimationFrame(drawAnimation);
  }

  // Animation starten
  drawAnimation();


  // ==========================================================================
  // 2. Dynamic Category Mappings & Logos
  // ==========================================================================
  function getCategoryIcon(categoryName) {
    const cat = categories.find(c => c.name === categoryName);
    return cat ? cat.icon : 'fa-folder';
  }

  function getCategoryColor(categoryName) {
    const cat = categories.find(c => c.name === categoryName);
    return cat && cat.color ? cat.color : '#a78bfa';
  }

  function renderIconHTML(iconClass, customStyle = '') {
    if (!iconClass) return '';
    if (iconClass.startsWith('fa-') || iconClass.startsWith('fab ') || iconClass.startsWith('fas ') || iconClass.startsWith('far ')) {
      // FontAwesome
      const prefix = iconClass.includes('fa-') && !iconClass.startsWith('fa-') ? '' : 'fa-solid';
      return `<i class="${prefix} ${iconClass}" style="${customStyle}"></i>`;
    } else {
      // Google Material Icon
      return `<span class="material-icons" style="${customStyle}; font-size: 1.1em; display: inline-flex; align-items: center; justify-content: center; vertical-align: middle;">${iconClass}</span>`;
    }
  }

  // Intelligente Logo-Erkennung für Homeserver-Dienste
  function getNamedLogoUrl(server) {
    const nameLower = server.name.toLowerCase();
    const urlLower = server.url.toLowerCase();

    // 1. Lokale Zuordnungen über das walksxcode jsDelivr CDN (sehr populäre Dashboard-Icons)
    if (nameLower.includes('home assistant') || nameLower.includes('homeassistant') || nameLower.includes('hass')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/home-assistant.png';
    }
    if (nameLower.includes('plex')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/plex.png';
    }
    if (nameLower.includes('pi-hole') || nameLower.includes('pihole') || nameLower.includes('pi.hole')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/pi-hole.png';
    }
    if (nameLower.includes('nextcloud')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/nextcloud.png';
    }
    if (nameLower.includes('portainer')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/portainer.png';
    }
    if (nameLower.includes('proxmox')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/proxmox.png';
    }
    if (nameLower.includes('openmediavault') || nameLower.includes('omv')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/openmediavault.png';
    }
    if (nameLower.includes('unifi')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/unifi.png';
    }
    if (nameLower.includes('synology')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/synology.png';
    }
    if (nameLower.includes('google')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/google.png';
    }
    if (nameLower.includes('adguard')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/adguard-home.png';
    }
    if (nameLower.includes('iobroker')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/iobroker.png';
    }
    if (nameLower.includes('node-red') || nameLower.includes('nodered')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/node-red.png';
    }
    if (nameLower.includes('fritz') || nameLower.includes('router')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/fritzbox.png';
    }
    if (nameLower.includes('docker')) {
      return 'https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/docker.png';
    }

    // 2. Öffentliche Domains via Google Favicon-API
    try {
      const url = new URL(server.url);
      const host = url.hostname;
      
      const isIP = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(host);
      const isLocalHost = host === 'localhost' || host.endsWith('.local');
      
      if (!isIP && !isLocalHost) {
        return `https://www.google.com/s2/favicons?sz=128&domain=${host}`;
      }
    } catch (e) {
      // Ignorieren bei URL-Fehlern
    }

    return null;
  }


  // ==========================================================================
  // 3. Render Logik (Gruppiert nach Kategorien)
  // ==========================================================================
  function updateStats() {
    const total = servers.length;
    const online = servers.filter(s => s.status === 'online').length;
    const offline = servers.filter(s => s.status === 'offline').length;

    statsTotal.textContent = total;
    statsOnline.textContent = online;
    statsOffline.textContent = offline;
  }

  function createServerCard(server) {
    const isPaused = server.paused === true || server.status === 'paused';
    const effectiveStatus = isPaused ? 'paused' : (server.status || 'checking');
    const card = document.createElement('a');
    card.className = `server-card status-${effectiveStatus}`;
    
    // Protokoll-Check für den Link, falls in alten Daten kein http/https definiert war
    let cardUrl = server.url || '';
    if (cardUrl && !/^https?:\/\//i.test(cardUrl.trim())) {
      cardUrl = `http://${cardUrl.trim()}`;
    }
    card.href = cardUrl;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    
    const locale = currentLang === 'de' ? 'de-DE' : 'en-US';
    let timeString = translate('status_never');
    if (server.lastChecked) {
      timeString = new Date(server.lastChecked).toLocaleTimeString(locale);
    }

    let latencyHtml = `<span class="text-dimmed">${translate('status_no_response')}</span>`;
    if (effectiveStatus === 'paused') {
      latencyHtml = `<i class="fa-solid fa-pause"></i> <span class="text-dimmed">${translate('status_paused')}</span>`;
    } else if (effectiveStatus === 'online' && server.latency !== null) {
      const latencyClass = server.latency > 200 ? 'latency-high' : '';
      const avgHint = (typeof server.avgLatency === 'number' && server.avgLatency > 0)
        ? ` <span class="avg-latency-hint" title="Durchschnittslatenz">(Ø ${server.avgLatency} ms)</span>`
        : '';
      latencyHtml = `<i class="fa-solid fa-gauge-high ${latencyClass}"></i> <span class="${latencyClass}">${server.latency} ms</span>${avgHint}`;
    } else if (effectiveStatus === 'checking') {
      latencyHtml = `<i class="fa-solid fa-spinner fa-spin"></i> ${translate('status_checking')}`;
    }

    let statusText = translate('status_offline');
    let statusBadgeClass = 'status-offline-badge';
    if (effectiveStatus === 'online') {
      statusText = translate('status_online');
      statusBadgeClass = 'status-online-badge';
    } else if (effectiveStatus === 'paused') {
      statusText = translate('status_paused');
      statusBadgeClass = 'status-paused-badge';
    } else if (effectiveStatus === 'checking') {
      statusText = translate('status_checking');
      statusBadgeClass = 'status-checking-badge';
    }
    
    const categoryIcon = getCategoryIcon(server.category);
    const categoryColor = getCategoryColor(server.category);
    const iconHTML = renderIconHTML(categoryIcon, `color: ${categoryColor}; font-size: 1rem;`);
    
    // Logo HTML ermitteln
    const primaryLogo = server.favicon;
    const fallbackLogo = getNamedLogoUrl(server);
    let logoHtml = '';
    const firstChar = server.name.trim().charAt(0).toUpperCase();

    if (primaryLogo && fallbackLogo) {
      logoHtml = `
        <div class="server-logo-container">
          <img class="server-logo-img" src="${primaryLogo}" alt="Logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <img class="server-logo-img" src="${fallbackLogo}" alt="Fallback Logo" style="display: none;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="server-logo-fallback" style="display: none; font-weight: 800; font-size: 1.3rem;">${firstChar}</div>
        </div>
      `;
    } else if (primaryLogo) {
      logoHtml = `
        <div class="server-logo-container">
          <img class="server-logo-img" src="${primaryLogo}" alt="Logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="server-logo-fallback" style="display: none; font-weight: 800; font-size: 1.3rem;">${firstChar}</div>
        </div>
      `;
    } else if (fallbackLogo) {
      logoHtml = `
        <div class="server-logo-container">
          <img class="server-logo-img" src="${fallbackLogo}" alt="Logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="server-logo-fallback" style="display: none; font-weight: 800; font-size: 1.3rem;">${firstChar}</div>
        </div>
      `;
    } else {
      logoHtml = `
        <div class="server-logo-container">
          <div class="server-logo-fallback" style="font-weight: 800; font-size: 1.3rem;">${firstChar}</div>
        </div>
      `;
    }

    // Uptime-Kuma-Heartbeat-Leiste (30 Segmente) & Uptime-% berechnen
    const BAR_SLOTS = 30;
    const rawBeats = Array.isArray(server.heartbeats) ? server.heartbeats.slice(-BAR_SLOTS) : [];
    const emptySlotsCount = Math.max(0, BAR_SLOTS - rawBeats.length);
    let barsHtml = '';

    for (let i = 0; i < emptySlotsCount; i++) {
      barsHtml += `<span class="hb-pill hb-empty"></span>`;
    }
    for (const beat of rawBeats) {
      const bTime = beat.t ? new Date(beat.t).toLocaleTimeString(locale) : '';
      let bClass = 'hb-up';
      let bLabel = `${bTime} • Online${typeof beat.l === 'number' ? ` (${beat.l} ms)` : ''}`;
      if (beat.s === 0) {
        bClass = 'hb-down';
        bLabel = `${bTime} • Offline`;
      } else if (beat.s === 2) {
        bClass = 'hb-paused';
        bLabel = `${bTime} • ${translate('status_paused')}`;
      }
      barsHtml += `<span class="hb-pill ${bClass}" title="${escapeHTML(bLabel)}"></span>`;
    }

    const uptimeVal = typeof server.uptimePercent === 'number' ? server.uptimePercent : (effectiveStatus === 'offline' ? 0 : 100);
    const uptimeBadgeClass = uptimeVal >= 99 ? 'uptime-good' : (uptimeVal >= 90 ? 'uptime-warn' : 'uptime-bad');
    const uptimeFormatted = `${uptimeVal % 1 === 0 ? uptimeVal : uptimeVal.toFixed(1)}%`;

    // Optionales SSL-Zertifikats-Badge für HTTPS-Dienste
    let sslBadgeHtml = '';
    if (typeof server.sslDaysLeft === 'number') {
      const sslWarnClass = server.sslDaysLeft <= 7 ? 'ssl-critical' : (server.sslDaysLeft <= 21 ? 'ssl-warn' : 'ssl-ok');
      sslBadgeHtml = `<div class="server-ssl-badge ${sslWarnClass}" title="SSL-Zertifikat gültig für weitere ${server.sslDaysLeft} Tage">
        <i class="fa-solid fa-lock"></i> <span>${server.sslDaysLeft}d</span>
      </div>`;
    }

    const isFav = server.favorite === true;
    const favTitle = isFav ? translate('tooltip_favorite_remove') : translate('tooltip_favorite_add');
    const pauseTitle = isPaused ? translate('tooltip_resume') : translate('tooltip_pause');
    const editTitle = translate('tooltip_edit');
    const deleteTitle = translate('tooltip_delete');
    
    card.innerHTML = `
      <!-- Actions -->
      <div class="card-actions">
        <button type="button" class="btn-icon pause-btn ${isPaused ? 'is-paused' : ''}" title="${pauseTitle}" data-id="${server.id}">
          <i class="fa-solid ${isPaused ? 'fa-play' : 'fa-pause'}"></i>
        </button>
        <button type="button" class="btn-icon favorite-btn ${isFav ? 'is-favorite' : ''}" title="${favTitle}" data-id="${server.id}">
          <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-star"></i>
        </button>
        <button type="button" class="btn-icon edit-btn" title="${editTitle}" data-id="${server.id}">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button type="button" class="btn-icon delete-btn" title="${deleteTitle}" data-id="${server.id}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>

      <div class="card-header">
        <span class="category-badge" style="border-color: ${categoryColor}33; background: ${categoryColor}0d;">
          ${iconHTML} <span style="margin-left: 4px; color: ${categoryColor}; font-weight: 600;">${server.category}</span>
        </span>
        <span class="status-badge ${statusBadgeClass}">
          <span class="indicator-dot ${effectiveStatus}-dot"></span> ${statusText}
        </span>
      </div>

      <div class="card-content-wrapper">
        ${logoHtml}
        <div class="server-card-info">
          <h3 class="server-title">${escapeHTML(server.name)}</h3>
          <span class="server-url">${escapeHTML(server.url)}</span>
        </div>
      </div>

      <div class="uptime-bar-row">
        <div class="heartbeat-strip">
          ${barsHtml}
        </div>
        <span class="uptime-percent-pill ${uptimeBadgeClass}" title="Verfügbarkeit (letzte Messungen)">${uptimeFormatted}</span>
      </div>

      <div class="card-details">
        <div class="server-latency">
          ${latencyHtml}
        </div>
        ${sslBadgeHtml}
        <div class="server-last-checked" style="margin-left: auto;">
          <i class="fa-solid fa-clock"></i> <span>${timeString}</span>
        </div>
      </div>
    `;

    // Event Listener für Buttons auf der Kachel hinzufügen
    const pauseBtn = card.querySelector('.pause-btn');
    const editBtn = card.querySelector('.edit-btn');
    const deleteBtn = card.querySelector('.delete-btn');
    const favBtn = card.querySelector('.favorite-btn');

    pauseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      togglePauseHandler(server.id);
    });

    favBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavoriteHandler(server.id);
    });

    editBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openEditDialog(server.id);
    });

    deleteBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      deleteServerHandler(server.id, server.name);
    });

    return card;
  }

  function renderServersList() {
    if (servers.length === 0) {
      tilesGrid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-server-slash"></i>
          <p>${translate('empty_servers_text')}</p>
          <button class="btn btn-primary" id="btn-add-first-server">
            <i class="fa-solid fa-plus"></i> ${translate('btn_add_first_server')}
          </button>
        </div>
      `;
      
      document.getElementById('btn-add-first-server')?.addEventListener('click', () => {
        openDialog();
      });
      updateStats();
      return;
    }

    tilesGrid.innerHTML = '';

    // 1. Favoriten-Bereich ganz oben rendern (ohne Kategorie-Überschrift)
    const favoriteServers = servers.filter(s => s.favorite === true);
    if (favoriteServers.length > 0) {
      const favSection = document.createElement('section');
      favSection.className = 'favorites-section';

      const favHeader = document.createElement('div');
      favHeader.className = 'favorites-header';
      favHeader.innerHTML = `<i class="fa-solid fa-star"></i> ${translate('favorites_title')}`;
      favSection.appendChild(favHeader);

      const favGrid = document.createElement('div');
      favGrid.className = 'favorites-grid';

      favoriteServers.forEach(server => {
        const card = createServerCard(server);
        favGrid.appendChild(card);
      });

      favSection.appendChild(favGrid);
      tilesGrid.appendChild(favSection);
    }

    // Server nach Kategorie gruppieren
    const grouped = {};
    categories.forEach(cat => {
      grouped[cat.name] = [];
    });
    
    const fallbackCategoryName = translate('fallback_category');
    grouped[fallbackCategoryName] = [];

    servers.forEach(server => {
      const catExists = categories.some(c => c.name === server.category);
      const targetCat = catExists ? server.category : fallbackCategoryName;
      grouped[targetCat].push(server);
    });

    // Sektionen für belegte Kategorien rendern (inkl. Fallback)
    const renderOrder = [...categories, { id: 'fallback', name: fallbackCategoryName, icon: 'fa-screwdriver-wrench' }];
    
    // Eingeklappte Zustände aus localStorage lesen
    const collapsedStates = JSON.parse(localStorage.getItem('collapsed-categories') || '{}');

    renderOrder.forEach(cat => {
      const catServers = grouped[cat.name] || [];
      if (catServers.length === 0) return; // Leere Sektionen ausblenden

      // Sektion erstellen
      const section = document.createElement('section');
      section.className = 'category-section';
      
      const isCollapsed = collapsedStates[cat.name] === true;
      if (isCollapsed) {
        section.classList.add('is-collapsed');
      }

      // Titel
      const sectionTitle = document.createElement('h2');
      sectionTitle.className = 'category-section-title';
      const catColor = cat.color || '#a78bfa';
      sectionTitle.style.borderBottom = `1px solid ${catColor}33`;
      
      const iconHTML = renderIconHTML(cat.icon, `color: ${catColor}; text-shadow: 0 0 10px ${catColor}80;`);
      sectionTitle.innerHTML = `
        ${iconHTML} 
        <span style="margin-left: 0.25rem;">${cat.name}</span>
        <i class="fa-solid fa-chevron-down collapse-arrow" style="color: var(--text-dimmed);"></i>
      `;
      
      // Klick-Event für Auf-/Zuklappen
      sectionTitle.addEventListener('click', () => {
        const currentlyCollapsed = section.classList.toggle('is-collapsed');
        const states = JSON.parse(localStorage.getItem('collapsed-categories') || '{}');
        states[cat.name] = currentlyCollapsed;
        localStorage.setItem('collapsed-categories', JSON.stringify(states));
      });

      section.appendChild(sectionTitle);

      // Grid
      const grid = document.createElement('div');
      grid.className = 'tiles-grid';

      catServers.forEach(server => {
        const card = createServerCard(server);
        grid.appendChild(card);
      });

      section.appendChild(grid);
      tilesGrid.appendChild(section);
    });

    updateStats();
  }

  // Helper zum Schutz vor XSS
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }


  // ==========================================================================
  // 4. API Operationen
  // ==========================================================================
  async function fetchServers() {
    try {
      const response = await fetch('/api/servers');
      if (!response.ok) throw new Error('API-Fehler beim Laden');
      servers = await response.ok ? await response.json() : [];
      renderServersList();
    } catch (error) {
      console.error('Fehler beim Abrufen der Server:', error);
      tilesGrid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-triangle-exclamation" style="color: var(--color-offline);"></i>
          <p>${translate('alert_backend_connection_failed')}</p>
          <button class="btn btn-secondary" onclick="window.location.reload()">
            <i class="fa-solid fa-arrows-rotate"></i> ${translate('btn_retry')}
          </button>
        </div>
      `;
    }
  }

  async function triggerStatusCheck() {
    btnRefresh.disabled = true;
    const originalContent = btnRefresh.innerHTML;
    btnRefresh.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translate('status_checking')}`;
    
    // Status in der UI temporär auf 'checking' setzen (pausierte Server bleiben pausiert)
    servers = servers.map(s => ({ ...s, status: s.paused ? 'paused' : 'checking' }));
    renderServersList();

    try {
      const response = await fetch('/api/servers/check', { method: 'POST' });
      if (!response.ok) throw new Error('Prüfung fehlgeschlagen');
      servers = await response.json();
    } catch (error) {
      console.error('Fehler beim Aktualisieren:', error);
      // Fallback: Erneut laden
      await fetchServers();
    } finally {
      renderServersList();
      btnRefresh.innerHTML = originalContent;
      btnRefresh.disabled = false;
    }
  }

  async function deleteServerHandler(id, name) {
    if (confirm(translate('alert_delete_server', { name: name }))) {
      try {
        const response = await fetch(`/api/servers/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Löschen fehlgeschlagen');
        
        servers = servers.filter(s => s.id !== id);
        renderServersList();
      } catch (error) {
        alert(translate('alert_delete_server_error'));
        console.error(error);
      }
    }
  }

  async function togglePauseHandler(id) {
    const server = servers.find(s => s.id === id);
    if (!server) return;

    const nextPaused = !server.paused;
    server.paused = nextPaused;
    server.status = nextPaused ? 'paused' : 'checking';
    renderServersList();

    try {
      const response = await fetch(`/api/servers/${id}/pause`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paused: nextPaused })
      });
      if (!response.ok) throw new Error('Pause-Status konnte nicht gespeichert werden');
      const savedServer = await response.json();
      servers = servers.map(s => s.id === id ? savedServer : s);
      renderServersList();
    } catch (error) {
      console.error(error);
      await fetchServers();
    }
  }

  async function toggleFavoriteHandler(id) {
    const server = servers.find(s => s.id === id);
    if (!server) return;

    const updatedFavorite = !server.favorite;
    
    // UI sofort anpassen (Optimistisches UI-Update)
    server.favorite = updatedFavorite;
    renderServersList();

    try {
      const response = await fetch(`/api/servers/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ favorite: updatedFavorite })
      });

      if (!response.ok) throw new Error('Favorit-Status konnte nicht gespeichert werden');
      const savedServer = await response.json();
      servers = servers.map(s => s.id === id ? savedServer : s);
      renderServersList();
    } catch (error) {
      console.error(error);
      // Rollback bei Fehler
      server.favorite = !updatedFavorite;
      renderServersList();
      alert(translate('alert_save_favorite_error'));
    }
  }


  // ==========================================================================
  // 5. Dialog / Modal Management
  // ==========================================================================
  function openDialog() {
    dialogTitle.setAttribute('data-i18n', 'dialog_add_title');
    applyLanguage(currentLang);
    serverForm.reset();
    inputId.value = '';
    if (inputIgnoreUpdates) inputIgnoreUpdates.checked = false;
    
    serverDialog.showModal();
  }

  function openEditDialog(id) {
    const server = servers.find(s => s.id === id);
    if (!server) return;

    dialogTitle.setAttribute('data-i18n', 'dialog_edit_title');
    applyLanguage(currentLang);
    inputId.value = server.id;
    inputName.value = server.name;
    inputUrl.value = server.url;
    inputCategory.value = server.category;
    if (inputIgnoreUpdates) {
      inputIgnoreUpdates.checked = !!server.ignoreUpdates || /paperless/i.test(server.name || '');
    }

    serverDialog.showModal();
  }

  function closeDialog() {
    serverDialog.close();
  }

  // Submit Handler
  serverForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = inputId.value;
    const serverData = {
      name: inputName.value.trim(),
      url: inputUrl.value.trim(),
      category: inputCategory.value,
      ignoreUpdates: inputIgnoreUpdates ? inputIgnoreUpdates.checked : false
    };

    const isEdit = id && id !== '';
    const url = isEdit ? `/api/servers/${id}` : '/api/servers';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(serverData)
      });

      if (!response.ok) throw new Error('Speichern fehlgeschlagen');

      const savedServer = await response.json();
      
      if (isEdit) {
        servers = servers.map(s => s.id === id ? savedServer : s);
      } else {
        servers.push(savedServer);
      }

      renderServersList();
      closeDialog();
    } catch (error) {
      alert(translate('alert_save_server_error'));
      console.error(error);
    }
  });

  // ==========================================================================
  // 5b. Netzwerk-Scanner Logik (Frontend)
  // ==========================================================================
  function openScanDialog() {
    scanDialog.showModal();
    // Zurücksetzen auf Standard-Ansicht
    scanStatusText.textContent = translate('scan_status_ready');
    scanProgressBar.className = 'progress-bar-fill';
    scanProgressBar.style.width = '0%';
    scanProgressContainer.style.display = 'none';
    scanSelectAllBar.style.display = 'none';
    btnImportSelected.style.display = 'none';
    scanResultsArea.innerHTML = `
      <div class="scan-info-text">
        <i class="fa-solid fa-circle-info" style="font-size: 2rem; color: var(--color-accent); margin-bottom: 0.75rem;"></i>
        <p>${translate('scan_info_desc')}</p>
      </div>
    `;
    btnStartScan.disabled = false;
    btnStartScan.innerHTML = `<i class="fa-solid fa-satellite-dish"></i> ${translate('btn_start_scan')}`;
  }

  function closeScanDialog() {
    scanDialog.close();
  }

  async function startNetworkScan() {
    btnStartScan.disabled = true;
    btnStartScan.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translate('btn_start_scan_loading')}`;
    scanStatusText.textContent = translate('scan_status_scanning');
    
    // Fortschrittsbalken vorbereiten und Animation starten
    scanProgressContainer.style.display = 'block';
    scanProgressBar.className = 'progress-bar-fill scanning';
    scanSelectAllBar.style.display = 'none';
    btnImportSelected.style.display = 'none';
    
    scanResultsArea.innerHTML = `
      <div class="scan-info-text">
        <i class="fa-solid fa-circle-notch fa-spin" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 0.75rem;"></i>
        <p>${translate('scan_info_scanning')}</p>
      </div>
    `;

    try {
      const response = await fetch('/api/scan', { method: 'POST' });
      if (!response.ok) throw new Error('Netzwerkscan fehlgeschlagen');
      
      const data = await response.json();
      
      // Fortschritt auf 100% setzen
      scanProgressBar.className = 'progress-bar-fill';
      scanProgressBar.style.width = '100%';
      
      scanStatusText.textContent = translate('scan_status_finished', { subnet: data.subnet, count: data.services.length });
      renderScanResults(data.services);
    } catch (error) {
      console.error(error);
      scanProgressBar.className = 'progress-bar-fill';
      scanProgressBar.style.width = '0%';
      scanStatusText.textContent = translate('scan_status_error');
      scanResultsArea.innerHTML = `
        <div class="scan-info-text">
          <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; color: var(--color-offline); margin-bottom: 0.75rem;"></i>
          <p>${translate('scan_status_error')}</p>
        </div>
      `;
    } finally {
      btnStartScan.disabled = false;
      btnStartScan.innerHTML = `<i class="fa-solid fa-arrows-rotate"></i> ${translate('btn_start_scan_again')}`;
    }
  }

  function renderScanResults(services) {
    scannedServices = services;
    chkSelectAll.checked = false;
    selectedCountText.textContent = '0';
    totalScannedCountText.textContent = services.length;
    btnImportSelected.disabled = true;

    if (services.length === 0) {
      scanSelectAllBar.style.display = 'none';
      btnImportSelected.style.display = 'none';
      scanResultsArea.innerHTML = `
        <div class="scan-info-text">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; color: var(--text-dimmed); margin-bottom: 0.75rem;"></i>
          <p>${translate('scan_no_services')}</p>
          <span style="font-size: 0.8rem; color: var(--text-dimmed);">${translate('scan_no_services_help')}</span>
        </div>
      `;
      return;
    }

    scanSelectAllBar.style.display = 'flex';
    btnImportSelected.style.display = 'inline-flex';
    scanResultsArea.innerHTML = '';
    
    services.forEach((service, index) => {
      const row = document.createElement('div');
      row.className = 'scan-result-row';
      
      const categoryIcon = service.isDocker ? 'fa-brands fa-docker' : getCategoryIcon(service.category);
      
      row.innerHTML = `
        <label class="custom-checkbox-container">
          <input type="checkbox" class="chk-service-item" data-index="${index}">
          <span class="checkbox-checkmark"></span>
          
          <div class="scan-result-info">
            <div class="scan-result-icon" style="${service.isDocker ? 'background: rgba(6, 182, 212, 0.1); color: var(--color-accent);' : ''}">
              <i class="${service.isDocker ? 'fa-brands fa-docker' : 'fa-solid ' + categoryIcon}"></i>
            </div>
            <div class="scan-result-text">
              <div class="scan-result-title">
                ${escapeHTML(service.name)}
                ${service.isDocker ? `<span style="font-size: 0.65rem; background: rgba(6, 182, 212, 0.2); border: 1px solid rgba(6, 182, 212, 0.4); padding: 2px 6px; border-radius: 4px; color: var(--color-accent); margin-left: 5px; font-weight: 700;">DOCKER</span>` : ''}
              </div>
              <span class="scan-result-url">${escapeHTML(service.url)}</span>
            </div>
          </div>
        </label>
      `;
      
      scanResultsArea.appendChild(row);
    });

    // Checkbox Event-Listeners registrieren
    const itemCheckboxes = scanResultsArea.querySelectorAll('.chk-service-item');
    itemCheckboxes.forEach(cb => {
      cb.addEventListener('change', updateSelectionCount);
    });
  }

  function updateSelectionCount() {
    const itemCheckboxes = scanResultsArea.querySelectorAll('.chk-service-item');
    const checkedCount = Array.from(itemCheckboxes).filter(cb => cb.checked).length;
    
    selectedCountText.textContent = checkedCount;
    btnImportSelected.disabled = checkedCount === 0;
    
    // Status von "Alle auswählen" anpassen
    chkSelectAll.checked = checkedCount === itemCheckboxes.length;
  }

  // Sammelimport ausgewählter Server
  async function importSelectedServices() {
    const itemCheckboxes = scanResultsArea.querySelectorAll('.chk-service-item');
    const selectedIndices = Array.from(itemCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => parseInt(cb.getAttribute('data-index'), 10));

    if (selectedIndices.length === 0) return;

    const servicesToImport = selectedIndices.map(idx => scannedServices[idx]);

    btnImportSelected.disabled = true;
    const originalContent = btnImportSelected.innerHTML;
    btnImportSelected.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translate('btn_import_selected_loading')}`;

    try {
      const response = await fetch('/api/servers/batch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ servers: servicesToImport })
      });

      if (!response.ok) throw new Error('Sammelimport fehlgeschlagen');

      const imported = await response.json();
      console.log(`Erfolgreich ${imported.length} Server importiert.`);
      
      // Liste neu laden
      await fetchServers();
      closeScanDialog();
    } catch (error) {
      alert(translate('alert_save_server_error'));
      console.error(error);
      btnImportSelected.disabled = false;
      btnImportSelected.innerHTML = originalContent;
    }
  }

  // Modal Fallback für Klick außerhalb (Light Dismiss in Safari / älteren Browsern)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    serverDialog.addEventListener('click', (event) => {
      if (event.target !== serverDialog) return;

      const rect = serverDialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );

      if (!isDialogContent) {
        closeDialog();
      }
    });
  }

  // Dialog-Events registrieren
  btnAddServer.addEventListener('click', openDialog);
  btnCloseDialog.addEventListener('click', closeDialog);
  btnCancelDialog.addEventListener('click', closeDialog);
  btnRefresh.addEventListener('click', triggerStatusCheck);

  // Scan-Dialog-Events registrieren
  btnScan.addEventListener('click', openScanDialog);
  btnCloseScanDialog.addEventListener('click', closeScanDialog);
  btnCancelScan.addEventListener('click', closeScanDialog);
  btnStartScan.addEventListener('click', startNetworkScan);
  btnImportSelected.addEventListener('click', importSelectedServices);

  // Settings-Dialog-Events registrieren
  btnSettings.addEventListener('click', () => openSettingsDialog('categories'));
  btnHelp.addEventListener('click', () => openSettingsDialog('help'));
  btnCloseSettingsDialog.addEventListener('click', closeSettingsDialog);
  btnCancelSettings.addEventListener('click', closeSettingsDialog);

  // Sprachauswahl-Events registrieren
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      applyLanguage(lang);
      renderServersList();
    });
  });

  // Tab-Events registrieren
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  btnTestTelegram.addEventListener('click', async () => {
    const token = telegramToken.value.trim();
    const chatId = telegramChatId.value.trim();

    if (!token || !chatId) {
      alert(translate('alert_telegram_test_empty'));
      return;
    }

    btnTestTelegram.disabled = true;
    const originalText = btnTestTelegram.innerHTML;
    btnTestTelegram.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translate('telegram_testing_btn')}`;

    try {
      const response = await fetch('/api/telegram/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botToken: token, chatId: chatId })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        alert(translate('alert_telegram_test_success'));
      } else {
        alert(translate('alert_telegram_test_error', { error: result.error || 'Unknown error' }));
      }
    } catch (err) {
      alert(translate('alert_telegram_test_network_error'));
      console.error(err);
    } finally {
      btnTestTelegram.disabled = false;
      btnTestTelegram.innerHTML = originalText;
    }
  });

  // Manuellen Update-Check & Bericht-Dialog auslösen
  async function openAndRunUpdatesCheck() {
    if (!updatesDialog) return;
    if (settingsDialog && settingsDialog.open) {
      settingsDialog.close();
    }
    if (!updatesDialog.open) {
      updatesDialog.showModal();
    }

    updatesStatusText.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="color: var(--color-accent); margin-right: 0.4rem;"></i> ${translate('updates_status_checking')}`;
    updatesProgressContainer.style.display = 'block';
    updatesProgressBar.className = 'progress-bar-fill scanning';
    btnRecheckUpdates.disabled = true;

    updatesResultsArea.innerHTML = `
      <div class="scan-info-text">
        <i class="fa-solid fa-circle-notch fa-spin" style="font-size: 2.3rem; color: var(--color-primary); margin-bottom: 0.75rem;"></i>
        <p>${translate('updates_status_checking')}</p>
      </div>
    `;

    try {
      const response = await fetch('/api/servers/check-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (!response.ok) throw new Error('Update check failed');

      updatesProgressBar.className = 'progress-bar-fill';
      updatesProgressBar.style.width = '100%';

      const summaryText = translate('updates_status_summary', {
        count: data.checkedCount || 0,
        newCount: data.newUpdatesCount || 0,
        excludedCount: data.excludedCount || 0
      });

      const tgHint = data.telegramSent
        ? `<div style="font-size: 0.8rem; color: var(--color-online); margin-top: 0.35rem; font-weight: 500;">${translate('updates_telegram_sent_hint')}</div>`
        : '';

      updatesStatusText.innerHTML = `<strong>${escapeHTML(summaryText)}</strong>${tgHint}`;

      renderUpdatesResults(data.results || [], data.excludedServers || []);
      await fetchServers();
    } catch (err) {
      console.error(err);
      updatesProgressBar.className = 'progress-bar-fill';
      updatesProgressBar.style.width = '0%';
      updatesStatusText.textContent = translate('alert_updates_check_error');
      updatesResultsArea.innerHTML = `
        <div class="scan-info-text">
          <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.3rem; color: var(--color-offline); margin-bottom: 0.75rem;"></i>
          <p>${translate('alert_updates_check_error')}</p>
        </div>
      `;
    } finally {
      btnRecheckUpdates.disabled = false;
    }
  }

  function renderUpdatesResults(results, excludedServers) {
    updatesResultsArea.innerHTML = '';

    if (results.length === 0 && excludedServers.length === 0) {
      updatesResultsArea.innerHTML = `
        <div class="scan-info-text">
          <i class="fa-solid fa-box-open" style="font-size: 2rem; color: var(--text-dimmed); margin-bottom: 0.75rem;"></i>
          <p>${translate('updates_empty_text')}</p>
        </div>
      `;
      return;
    }

    // 1. Geprüfte GitHub-Dienste sortieren (Offene Container-Updates zuerst, dann bereits aktualisierte Container, dann externe Dienste)
    const sortedResults = [...results].sort((a, b) => {
      const aNeedsUpdate = a.canUpdateContainer && !a.isInstalledLatest;
      const bNeedsUpdate = b.canUpdateContainer && !b.isInstalledLatest;
      if (aNeedsUpdate !== bNeedsUpdate) return aNeedsUpdate ? -1 : 1;
      if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
      if (a.canUpdateContainer !== b.canUpdateContainer) return a.canUpdateContainer ? -1 : 1;
      return (a.serverName || '').localeCompare(b.serverName || '');
    });

    sortedResults.forEach(item => {
      const isAlreadyInstalled = Boolean(item.isInstalledLatest);
      const row = document.createElement('div');
      row.className = `update-result-row ${item.isNew && !isAlreadyInstalled ? 'is-new-update' : ''} ${isAlreadyInstalled ? 'is-installed-latest' : ''}`;

      let badgeClass = 'up-to-date';
      let badgeLabel = translate('updates_badge_current');
      if (isAlreadyInstalled) {
        badgeClass = 'installed-latest';
        badgeLabel = translate('updates_badge_installed');
      } else if (item.isNew) {
        badgeClass = 'new-release';
        badgeLabel = translate('updates_badge_new');
      }

      const containerMetaHtml = item.canUpdateContainer
        ? `<div class="update-container-meta">
             <span><i class="fa-brands fa-docker"></i> Container: <code>${escapeHTML(item.containerName)}</code> (${escapeHTML(item.hostIp || '')})</span>
             ${item.rollbackAvailable ? `<span class="update-backup-pill"><i class="fa-solid fa-clock-rotate-left"></i> Backup bereit</span>` : ''}
           </div>`
        : `<div class="update-container-meta" style="color: var(--text-dimmed);">
             <span><i class="fa-solid fa-globe"></i> Externer Dienst (Nur Release-Info)</span>
           </div>`;

      let updateBtnHtml = '';
      if (item.canUpdateContainer) {
        if (isAlreadyInstalled) {
          updateBtnHtml = `<span class="btn-already-updated">
             <i class="fa-solid fa-circle-check"></i> <span>${translate('updates_btn_already_updated')}</span>
           </span>`;
        } else {
          updateBtnHtml = `<button type="button" class="btn-update-container" data-server-id="${escapeHTML(item.serverId)}" data-server-name="${escapeHTML(item.serverName)}" data-container-name="${escapeHTML(item.containerName)}">
             <i class="fa-solid fa-download"></i> <span>${translate('updates_btn_start_update')}</span>
           </button>`;
        }
      }

      const rollbackBtnHtml = (item.canUpdateContainer && item.rollbackAvailable)
        ? `<button type="button" class="btn-rollback-container" data-server-id="${escapeHTML(item.serverId)}" data-server-name="${escapeHTML(item.serverName)}" data-container-name="${escapeHTML(item.containerName)}" title="${escapeHTML(item.rollbackVersion || '')}">
             <i class="fa-solid fa-rotate-left"></i> <span>${translate('updates_btn_rollback')}</span>
           </button>`
        : '';

      row.innerHTML = `
        <div class="update-row-header">
          <div class="update-row-main">
            <div class="scan-result-icon" style="background: rgba(139, 92, 246, 0.12); color: var(--color-primary);">
              <i class="fa-brands fa-github" style="font-size: 1.25rem;"></i>
            </div>
            <div class="update-row-title-group">
              <div class="update-row-name">${escapeHTML(item.serverName)}</div>
              <div class="update-row-repo">
                ${escapeHTML(item.repo || item.repoLabel || '')}
                ${item.previousVersion && item.previousVersion !== item.version ? ` • Vorher: ${escapeHTML(item.previousVersion)}` : ''}
              </div>
            </div>
          </div>
          <div class="update-row-badges">
            <span class="update-version-pill"><i class="fa-solid fa-tag" style="font-size: 0.7rem;"></i> ${escapeHTML(item.version)}</span>
            <span class="update-status-badge ${badgeClass}">${badgeLabel}</span>
          </div>
        </div>
        <div class="update-row-footer">
          ${containerMetaHtml}
          <div class="update-actions-group">
            ${updateBtnHtml}
            ${rollbackBtnHtml}
            <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="btn-release-link">
              <span>${translate('updates_btn_release_notes')}</span>
              <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.72rem;"></i>
            </a>
          </div>
        </div>
      `;

      const updateBtn = row.querySelector('.btn-update-container');
      if (updateBtn) {
        updateBtn.addEventListener('click', () => handleContainerUpdate(item, updateBtn));
      }

      const rollbackBtn = row.querySelector('.btn-rollback-container');
      if (rollbackBtn) {
        rollbackBtn.addEventListener('click', () => handleContainerRollback(item, rollbackBtn));
      }

      updatesResultsArea.appendChild(row);
    });

    // 2. Ausgeschlossene Dienste (wie Paperless) transparent auflisten
    excludedServers.forEach(item => {
      const row = document.createElement('div');
      row.className = 'update-result-row is-excluded';

      row.innerHTML = `
        <div class="update-row-header">
          <div class="update-row-main">
            <div class="scan-result-icon" style="background: rgba(245, 158, 11, 0.1); color: #fcd34d;">
              <i class="fa-solid fa-shield-halved"></i>
            </div>
            <div class="update-row-title-group">
              <div class="update-row-name">${escapeHTML(item.serverName)}</div>
              <div class="update-row-repo">Updates für diesen Dienst sind dauerhaft gesperrt</div>
            </div>
          </div>
          <div class="update-row-badges">
            <span class="update-status-badge excluded">${translate('updates_badge_excluded')}</span>
          </div>
        </div>
      `;

      updatesResultsArea.appendChild(row);
    });
  }

  async function handleContainerUpdate(item, btnEl) {
    if (!confirm(translate('updates_confirm_update', { container: item.containerName, name: item.serverName }))) {
      return;
    }

    const originalHtml = btnEl.innerHTML;
    btnEl.disabled = true;
    btnEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${translate('updates_btn_updating')}</span>`;

    try {
      const response = await fetch(`/api/servers/${encodeURIComponent(item.serverId)}/update-container`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Update failed');
      }

      alert(translate('updates_update_success', { name: item.serverName, container: item.containerName }));
      await openAndRunUpdatesCheck();
    } catch (err) {
      console.error(err);
      alert(translate('updates_action_error', { error: err.message }));
      btnEl.disabled = false;
      btnEl.innerHTML = originalHtml;
    }
  }

  async function handleContainerRollback(item, btnEl) {
    if (!confirm(translate('updates_confirm_rollback', { container: item.containerName, name: item.serverName }))) {
      return;
    }

    const originalHtml = btnEl.innerHTML;
    btnEl.disabled = true;
    btnEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${translate('updates_btn_rolling_back')}</span>`;

    try {
      const response = await fetch(`/api/servers/${encodeURIComponent(item.serverId)}/rollback-container`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Rollback failed');
      }

      alert(translate('updates_rollback_success', { name: item.serverName, container: item.containerName }));
      await openAndRunUpdatesCheck();
    } catch (err) {
      console.error(err);
      alert(translate('updates_action_error', { error: err.message }));
      btnEl.disabled = false;
      btnEl.innerHTML = originalHtml;
    }
  }

  function closeUpdatesDialog() {
    if (updatesDialog) updatesDialog.close();
  }

  if (btnHeaderUpdates) {
    btnHeaderUpdates.addEventListener('click', openAndRunUpdatesCheck);
  }
  if (btnRecheckUpdates) {
    btnRecheckUpdates.addEventListener('click', openAndRunUpdatesCheck);
  }
  if (btnCloseUpdatesDialog) {
    btnCloseUpdatesDialog.addEventListener('click', closeUpdatesDialog);
  }
  if (btnCancelUpdates) {
    btnCancelUpdates.addEventListener('click', closeUpdatesDialog);
  }
  if (btnCheckUpdates) {
    btnCheckUpdates.addEventListener('click', openAndRunUpdatesCheck);
  }

  // Check-All Event-Listener registrieren
  chkSelectAll.addEventListener('change', () => {
    const isChecked = chkSelectAll.checked;
    const itemCheckboxes = scanResultsArea.querySelectorAll('.chk-service-item');
    itemCheckboxes.forEach(cb => {
      cb.checked = isChecked;
    });
    updateSelectionCount();
  });

  // ==========================================================================
  // 5c. Kategorie-Einstellungen Logik (Settings Modal)
  // ==========================================================================
  async function fetchCategories() {
    try {
      const response = await fetch('/api/categories');
      if (!response.ok) throw new Error('Kategorien konnten nicht geladen werden');
      categories = await response.json();
      populateCategorySelects();
    } catch (error) {
      console.error('Fehler beim Abrufen der Kategorien:', error);
    }
  }

  function populateCategorySelects() {
    const select = document.getElementById('server-category');
    select.innerHTML = '';
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat.name;
      option.textContent = cat.name;
      select.appendChild(option);
    });
  }

  async function fetchSettings() {
    try {
      const response = await fetch('/api/settings');
      if (response.ok) {
        const settings = await response.json();
        telegramEnabled.checked = !!settings.telegram?.enabled;
        if (telegramWeeklyUpdates) {
          telegramWeeklyUpdates.checked = settings.telegram?.weeklyUpdates !== false;
        }
        telegramToken.value = settings.telegram?.botToken || '';
        telegramChatId.value = settings.telegram?.chatId || '';
      }
    } catch (error) {
      console.error('Fehler beim Laden der Einstellungen:', error);
    }
  }

  function switchTab(tabId) {
    tabButtons.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    tabContents.forEach(content => {
      if (content.getAttribute('data-tab') === tabId) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });
  }

  async function openSettingsDialog(defaultTab = 'categories') {
    editingCategoryIndex = null;
    localCategoriesCopy = JSON.parse(JSON.stringify(categories));
    renderSettingsCategories();
    await fetchSettings();
    switchTab(defaultTab);
    settingsDialog.showModal();
  }

  function closeSettingsDialog() {
    settingsDialog.close();
  }

  function renderSettingsCategories() {
    categoriesListArea.innerHTML = '';
    
    localCategoriesCopy.forEach((cat, index) => {
      const row = document.createElement('div');
      row.className = 'category-settings-row';
      
      if (index === editingCategoryIndex) {
        // Inline-Editor rendern
        row.innerHTML = `
          <form class="category-edit-form" style="display: flex; gap: 0.5rem; align-items: center; width: 100%; flex-wrap: wrap;">
            <input type="text" class="category-edit-input" id="edit-cat-name-${index}" value="${escapeHTML(cat.name)}" required autocomplete="off" style="flex: 2; min-width: 120px;">
            <select class="category-edit-select" id="edit-cat-icon-${index}" style="flex: 1.2; min-width: 100px;"></select>
            <div class="color-picker-wrapper" style="display: inline-flex; align-items: center; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 0 0.5rem; height: 38px; gap: 0.35rem;">
              <i class="fa-solid fa-palette" style="color: var(--text-muted); font-size: 0.8rem;"></i>
              <input type="color" id="edit-cat-color-${index}" value="${cat.color || '#a78bfa'}" style="border: none; background: none; width: 22px; height: 22px; cursor: pointer; padding: 0; outline: none;">
            </div>
            <div class="category-edit-actions" style="display: flex; gap: 0.35rem; margin-left: auto;">
              <button type="submit" class="btn-icon save-btn-cat" title="${translate('btn_save')}" style="color: var(--color-online);">
                <i class="fa-solid fa-check"></i>
              </button>
              <button type="button" class="btn-icon cancel-btn-cat" title="${translate('btn_cancel')}" style="color: var(--text-dimmed);">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </form>
        `;
        
        const selectEl = row.querySelector('.category-edit-select');
        populateIconSelect(selectEl, cat.icon);
        
        row.querySelector('.category-edit-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const newName = document.getElementById(`edit-cat-name-${index}`).value.trim();
          const newIcon = document.getElementById(`edit-cat-icon-${index}`).value;
          const newColor = document.getElementById(`edit-cat-color-${index}`).value;
          
          if (newName === '') {
            alert(translate('alert_cat_name_empty'));
            return;
          }

          const nameExists = localCategoriesCopy.some((c, idx) => idx !== index && c.name.toLowerCase() === newName.toLowerCase());
          if (nameExists) {
            alert(translate('alert_cat_exists'));
            return;
          }
          
          localCategoriesCopy[index].name = newName;
          localCategoriesCopy[index].icon = newIcon;
          localCategoriesCopy[index].color = newColor;
          editingCategoryIndex = null;
          renderSettingsCategories();
        });
        
        row.querySelector('.cancel-btn-cat').addEventListener('click', () => {
          editingCategoryIndex = null;
          renderSettingsCategories();
        });
        
      } else {
        // Normale Zeile rendern
        const catColor = cat.color || '#a78bfa';
        const iconHTML = renderIconHTML(cat.icon, `color: ${catColor};`);
        row.innerHTML = `
          <div class="category-settings-info">
            <div class="category-settings-icon-preview" style="background: ${catColor}1a; border: 1px solid ${catColor}33;">
              ${iconHTML}
            </div>
            <span class="category-settings-name">${escapeHTML(cat.name)}</span>
            <span style="display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: ${catColor}; border: 1px solid rgba(255,255,255,0.2); margin-left: 0.5rem;" title="${catColor}"></span>
          </div>
          <div class="category-settings-actions">
            <button type="button" class="btn-icon edit-btn-cat" title="${translate('tooltip_edit')}" data-index="${index}">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button type="button" class="btn-icon delete-btn-cat" title="${translate('tooltip_delete')}" data-index="${index}">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        `;

        row.querySelector('.edit-btn-cat').addEventListener('click', () => {
          editingCategoryIndex = index;
          renderSettingsCategories();
        });

        row.querySelector('.delete-btn-cat').addEventListener('click', () => {
          if (confirm(translate('alert_cat_delete_confirm', { name: cat.name }))) {
            localCategoriesCopy.splice(index, 1);
            if (editingCategoryIndex === index) {
              editingCategoryIndex = null;
            } else if (editingCategoryIndex > index) {
              editingCategoryIndex--;
            }
            renderSettingsCategories();
          }
        });
      }

      categoriesListArea.appendChild(row);
    });
  }

  // Hinzufügen-Formular in den Einstellungen
  addCategoryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = newCatNameInput.value.trim();
    const icon = newCatIconInput.value.trim() || 'fa-server';
    const color = newCatColorInput.value || '#a78bfa';

    if (localCategoriesCopy.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      alert(translate('alert_cat_exists'));
      return;
    }

    localCategoriesCopy.push({
      id: `cat-${Date.now()}`,
      name,
      icon,
      color
    });

    renderSettingsCategories();
    addCategoryForm.reset();
  });

  // Einstellungen speichern
  btnSaveSettings.addEventListener('click', async () => {
    btnSaveSettings.disabled = true;
    const originalContent = btnSaveSettings.innerHTML;
    btnSaveSettings.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translate('btn_saving')}`;

    try {
      // 1. Kategorien speichern
      const responseCat = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ categories: localCategoriesCopy })
      });

      if (!responseCat.ok) throw new Error('Speichern der Kategorien fehlgeschlagen');
      categories = await responseCat.json();
      populateCategorySelects();

      // 2. Telegram-Einstellungen speichern
      const responseSettings = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          telegram: {
            enabled: telegramEnabled.checked,
            weeklyUpdates: telegramWeeklyUpdates ? telegramWeeklyUpdates.checked : true,
            botToken: telegramToken.value.trim(),
            chatId: telegramChatId.value.trim()
          }
        })
      });

      if (!responseSettings.ok) throw new Error('Speichern der Einstellungen fehlgeschlagen');

      renderServersList();
      closeSettingsDialog();
    } catch (error) {
      alert(translate('alert_save_settings_error', { error: error.message }));
      console.error(error);
    } finally {
      btnSaveSettings.disabled = false;
      btnSaveSettings.innerHTML = originalContent;
    }
  });

  // Fallbacks für Klick außerhalb
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    scanDialog.addEventListener('click', (event) => {
      if (event.target !== scanDialog) return;
      const rect = scanDialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isDialogContent) closeScanDialog();
    });

    settingsDialog.addEventListener('click', (event) => {
      if (event.target !== settingsDialog) return;
      const rect = settingsDialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isDialogContent) closeSettingsDialog();
    });

    if (updatesDialog) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      updatesDialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, updatesDialog); });
      updatesDialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, updatesDialog)) closeUpdatesDialog(); });
    }
  }

  // ==========================================================================
  // 5b. 3-2-1 Backup-Center & 10-Tage-Übersicht (Unterseite)
  // ==========================================================================
  const btnHeaderBackups = document.getElementById('btn-header-backups');
  const backupsView = document.getElementById('backups-view');
  const btnBackDashboard = document.getElementById('btn-back-dashboard');
  const btnRefreshBackups = document.getElementById('btn-refresh-backups');
  const backupsContentArea = document.getElementById('backups-content-area');
  const backupsGeneratedAt = document.getElementById('backups-generated-at');
  const logoAreaEl = document.querySelector('.logo-area');

  let backupsDataCache = null;
  let activeBackupSystemFilter = 'all';

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '–';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    const val = bytes / Math.pow(1024, i);
    return `${val >= 100 ? Math.round(val) : val.toFixed(i >= 3 ? 2 : 1)} ${units[i]}`;
  }

  function formatShortDayHeader(dateStr) {
    try {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      const locale = currentLang === 'de' ? 'de-DE' : 'en-US';
      const weekday = dt.toLocaleDateString(locale, { weekday: 'short' }).replace('.', '');
      return { weekday, dayMonth: `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.` };
    } catch {
      return { weekday: '', dayMonth: dateStr };
    }
  }

  function formatDateTimeDE(isoStr) {
    if (!isoStr) return '–';
    try {
      const dt = new Date(isoStr);
      if (Number.isNaN(dt.getTime())) return isoStr;
      const locale = currentLang === 'de' ? 'de-DE' : 'en-US';
      return dt.toLocaleString(locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  }

  function getSystemMeta(systemId) {
    switch (systemId) {
      case 'server-97':
        return { icon: 'fa-server', color: '#8b5cf6', badge: '192.168.100.97', shortName: 'Server .97' };
      case 'server-251':
        return { icon: 'fa-hard-drive', color: '#06b6d4', badge: '192.168.100.251', shortName: 'OMV NAS .251' };
      case 'home-assistant':
        return { icon: 'fa-house-signal', color: '#3b82f6', badge: '192.168.100.204', shortName: 'Home Assistant' };
      case 'strato-vps':
        return { icon: 'fa-cloud', color: '#10b981', badge: '82.165.172.224', shortName: 'Strato Cloud VPS' };
      default:
        return { icon: 'fa-database', color: '#a78bfa', badge: '', shortName: systemId };
    }
  }

  function showBackupsPage() {
    if (!backupsView) return;
    tilesGrid.style.display = 'none';
    backupsView.style.display = 'block';
    if (btnHeaderBackups) btnHeaderBackups.classList.add('active-subpage-btn');
    if (window.location.hash !== '#backups') {
      history.replaceState(null, '', '#backups');
    }
    fetchAndRenderBackups(false);
  }

  function showDashboardPage() {
    if (!backupsView) return;
    backupsView.style.display = 'none';
    tilesGrid.style.display = '';
    if (btnHeaderBackups) btnHeaderBackups.classList.remove('active-subpage-btn');
    if (window.location.hash === '#backups') {
      history.replaceState(null, '', window.location.pathname);
    }
  }

  if (btnHeaderBackups) {
    btnHeaderBackups.addEventListener('click', () => {
      if (backupsView && backupsView.style.display !== 'none') {
        showDashboardPage();
      } else {
        showBackupsPage();
      }
    });
  }

  if (btnBackDashboard) {
    btnBackDashboard.addEventListener('click', () => showDashboardPage());
  }

  if (logoAreaEl) {
    logoAreaEl.style.cursor = 'pointer';
    logoAreaEl.addEventListener('click', () => showDashboardPage());
  }

  if (btnRefreshBackups) {
    btnRefreshBackups.addEventListener('click', () => fetchAndRenderBackups(true));
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#backups') {
      showBackupsPage();
    } else {
      showDashboardPage();
    }
  });

  async function fetchAndRenderBackups(force = false) {
    if (!backupsContentArea) return;
    if (btnRefreshBackups) btnRefreshBackups.disabled = true;

    if (!backupsDataCache || force) {
      backupsContentArea.innerHTML = `
        <div class="loading-state">
          <i class="fa-solid fa-circle-notch fa-spin"></i>
          <span>Prüfe Backup-Archive, Kopia-Snapshots &amp; Protokolle der letzten 10 Tage...</span>
        </div>
      `;
    }

    try {
      const res = await fetch(force ? '/api/backups?force=1' : '/api/backups');
      if (!res.ok) throw new Error('Fehler beim Laden der Backup-Daten');
      backupsDataCache = await res.json();
      renderBackupsSubpage(backupsDataCache);
    } catch (err) {
      console.error(err);
      backupsContentArea.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-triangle-exclamation" style="color: var(--color-offline);"></i>
          <p>Backup-Status konnte nicht abgerufen werden: ${escapeHTML(err.message || 'Unbekannter Fehler')}</p>
          <button type="button" class="btn btn-primary" id="btn-retry-backups">
            <i class="fa-solid fa-arrows-rotate"></i> Erneut versuchen
          </button>
        </div>
      `;
      document.getElementById('btn-retry-backups')?.addEventListener('click', () => fetchAndRenderBackups(true));
    } finally {
      if (btnRefreshBackups) btnRefreshBackups.disabled = false;
    }
  }

  function renderBackupsSubpage(data) {
    if (!backupsContentArea || !data) return;

    if (backupsGeneratedAt && data.generatedAt) {
      backupsGeneratedAt.textContent = `Stand: ${formatDateTimeDE(data.generatedAt)}`;
    }

    const summary = data.summary || {};
    const days = Array.isArray(data.days) ? data.days : [];
    const jobs = Array.isArray(data.jobs) ? data.jobs : [];
    const disks = Array.isArray(data.disks) ? data.disks : [];
    const recentRuns = Array.isArray(data.recentRuns) ? data.recentRuns : [];

    const filteredJobs = activeBackupSystemFilter === 'all'
      ? jobs
      : jobs.filter(j => j.systemId === activeBackupSystemFilter);

    const filteredRuns = activeBackupSystemFilter === 'all'
      ? recentRuns
      : recentRuns.filter(r => r.systemId === activeBackupSystemFilter);

    const countBySystem = (sysId) => jobs.filter(j => j.systemId === sysId).length;

    // Disk usage bars
    const disksHtml = disks.map(d => `
      <div class="backup-disk-row">
        <div class="backup-disk-header">
          <span><i class="fa-solid fa-hard-drive"></i> ${escapeHTML(d.label)}</span>
          <span>${formatBytes(d.usedBytes)} / ${formatBytes(d.totalBytes)} (${d.usedPercent}%)</span>
        </div>
        <div class="backup-disk-bar">
          <div class="backup-disk-fill ${d.usedPercent > 85 ? 'warn' : ''}" style="width: ${Math.min(100, d.usedPercent)}%;"></div>
        </div>
      </div>
    `).join('');

    // 10-Day Matrix Header
    const dayHeadersHtml = days.map((d, idx) => {
      const { weekday, dayMonth } = formatShortDayHeader(d);
      const isToday = idx === days.length - 1;
      return `<th class="matrix-day-col ${isToday ? 'is-today' : ''}">
        <div class="matrix-weekday">${escapeHTML(weekday)}</div>
        <div class="matrix-daymonth">${escapeHTML(dayMonth)}</div>
      </th>`;
    }).join('');

    // 10-Day Matrix Rows
    const matrixRowsHtml = filteredJobs.map(job => {
      const sysMeta = getSystemMeta(job.systemId);
      const cellsHtml = (job.timeline || []).map(cell => {
        let cellClass = 'cell-missing';
        let iconHtml = '<i class="fa-solid fa-minus"></i>';
        let subText = '–';
        if (cell.status === 'success') {
          cellClass = 'cell-success';
          iconHtml = '<i class="fa-solid fa-check"></i>';
          subText = cell.sizeBytes ? formatBytes(cell.sizeBytes) : 'OK';
        } else if (cell.status === 'rotated') {
          cellClass = 'cell-cloud';
          iconHtml = '<i class="fa-solid fa-cloud-arrow-up"></i>';
          subText = 'Cloud/Log';
        } else if (cell.status === 'error') {
          cellClass = 'cell-error';
          iconHtml = '<i class="fa-solid fa-xmark"></i>';
          subText = 'Fehler';
        }
        const timePart = cell.timestamp ? cell.timestamp.split('T')[1]?.slice(0, 5) || '' : '';
        const tooltip = `${job.name}\nDatum: ${cell.date}${timePart ? ` (${timePart} Uhr)` : ''}\nGröße: ${formatBytes(cell.sizeBytes)}\nInfo: ${cell.note || ''}`;
        return `<td class="matrix-status-cell ${cellClass}" title="${escapeHTML(tooltip)}">
          <div class="matrix-cell-inner">
            <span class="matrix-cell-icon">${iconHtml}</span>
            <span class="matrix-cell-size">${escapeHTML(subText)}</span>
          </div>
        </td>`;
      }).join('');

      return `
        <tr>
          <td class="matrix-job-col">
            <div class="matrix-job-info">
              <span class="matrix-sys-pill" style="color: ${sysMeta.color}; border-color: ${sysMeta.color}44; background: ${sysMeta.color}15;">
                <i class="fa-solid ${sysMeta.icon}"></i> ${escapeHTML(sysMeta.shortName)}
              </span>
              <div class="matrix-job-title">${escapeHTML(job.name)}</div>
              <div class="matrix-job-schedule"><i class="fa-regular fa-clock"></i> ${escapeHTML(job.schedule)}</div>
            </div>
          </td>
          ${cellsHtml}
        </tr>
      `;
    }).join('');

    // Group filtered jobs by system for visual cards
    const systemOrder = [
      { id: 'server-97', title: 'Anwendungs-Server (192.168.100.97)', desc: 'Paperless-ngx, Nextcloud/OwnCloud, n8n, Firefly III, Vaultwarden, Stirling-PDF, OnlyOffice & Portainer' },
      { id: 'server-251', title: 'Storage- & Backup-Server OMV (192.168.100.251)', desc: 'OpenArchiver, Pocket ID, Homarr, Termix, Disk-2-Mirror, Strato Offsite-Sync & Kopia Google Drive' },
      { id: 'home-assistant', title: 'Smart Home – Home Assistant (192.168.100.204)', desc: 'Tägliche Voll-Backups (Core, Add-ons, Zigbee & MQTT) auf OMV NAS & Google Drive' },
      { id: 'strato-vps', title: 'Strato Cloud VPS (82.165.172.224 – Vitrum Pro & Scheibenwischer)', desc: 'Stündliche Kopia-Snapshots, PostgreSQL/SQLite-Dumps & bidirektionaler Offsite-Sync' }
    ];

    const systemSectionsHtml = systemOrder
      .filter(sys => activeBackupSystemFilter === 'all' || activeBackupSystemFilter === sys.id)
      .map(sys => {
        const sysJobs = filteredJobs.filter(j => j.systemId === sys.id);
        if (sysJobs.length === 0) return '';
        const sysMeta = getSystemMeta(sys.id);

        const jobCardsHtml = sysJobs.map(job => {
          const okDaysCount = (job.timeline || []).filter(t => t.status === 'success' || t.status === 'rotated').length;
          const totalDaysCount = (job.timeline || []).length || 10;
          const miniBarsHtml = (job.timeline || []).map(t => {
            const cls = t.status === 'success' ? 'mini-ok' : (t.status === 'rotated' ? 'mini-cloud' : 'mini-miss');
            const { dayMonth } = formatShortDayHeader(t.date);
            return `<div class="backup-mini-day ${cls}" title="${escapeHTML(`${t.date}: ${t.note || ''} (${formatBytes(t.sizeBytes)})`)}">
              <span class="mini-day-bar"></span>
              <span class="mini-day-label">${escapeHTML(dayMonth.slice(0, 5))}</span>
            </div>`;
          }).join('');

          return `
            <div class="backup-job-card">
              <div class="backup-job-card-header">
                <div>
                  <div class="backup-job-name">${escapeHTML(job.name)}</div>
                  <div class="backup-job-schedule"><i class="fa-regular fa-calendar-check"></i> ${escapeHTML(job.schedule)}</div>
                </div>
                <span class="backup-job-badge ${job.status === 'healthy' ? 'is-ok' : 'is-warn'}">
                  <i class="fa-solid ${job.status === 'healthy' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
                  ${okDaysCount}/${totalDaysCount} Tage OK
                </span>
              </div>

              <div class="backup-job-routes">
                <div class="backup-route-line">
                  <span class="route-label">Quelle:</span>
                  <span class="route-val">${escapeHTML(job.source)}</span>
                </div>
                <div class="backup-route-line">
                  <span class="route-label">Ziel:</span>
                  <span class="route-val highlight">${escapeHTML(job.target)}</span>
                </div>
              </div>

              <div class="backup-mini-timeline">
                ${miniBarsHtml}
              </div>

              <div class="backup-job-card-footer">
                <span><i class="fa-solid fa-clock-rotate-left"></i> Letztes Backup: <strong>${formatDateTimeDE(job.lastBackupAt)}</strong></span>
                <span class="backup-size-pill"><i class="fa-solid fa-database"></i> ${formatBytes(job.latestSizeBytes)}</span>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="backup-system-section">
            <div class="backup-system-header" style="border-left: 4px solid ${sysMeta.color};">
              <div class="backup-system-title-row">
                <i class="fa-solid ${sysMeta.icon}" style="color: ${sysMeta.color}; font-size: 1.25rem;"></i>
                <h3>${escapeHTML(sys.title)}</h3>
                <span class="backup-sys-ip-badge">${escapeHTML(sysMeta.badge)}</span>
              </div>
              <p>${escapeHTML(sys.desc)}</p>
            </div>
            <div class="backup-jobs-grid">
              ${jobCardsHtml}
            </div>
          </div>
        `;
      }).join('');

    // Recent Backup Runs Table (last 10 days)
    const recentRowsHtml = filteredRuns.slice(0, 45).map(run => {
      const sysMeta = getSystemMeta(run.systemId);
      const statusBadge = run.status === 'success'
        ? `<span class="run-badge run-ok"><i class="fa-solid fa-check"></i> Archiv OK</span>`
        : `<span class="run-badge run-cloud"><i class="fa-solid fa-cloud"></i> Cloud / Log OK</span>`;

      return `
        <tr>
          <td class="run-time-col">${formatDateTimeDE(run.timestamp)}</td>
          <td>
            <span class="matrix-sys-pill" style="color: ${sysMeta.color}; border-color: ${sysMeta.color}44; background: ${sysMeta.color}15;">
              <i class="fa-solid ${sysMeta.icon}"></i> ${escapeHTML(sysMeta.shortName)}
            </span>
          </td>
          <td class="run-job-col">
            <strong>${escapeHTML(run.jobName)}</strong>
            <div class="run-sample-file">${escapeHTML(run.sampleFile || '')}</div>
          </td>
          <td class="run-target-col">${escapeHTML(run.target || '')}</td>
          <td class="run-size-col">${formatBytes(run.sizeBytes)}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    }).join('');

    backupsContentArea.innerHTML = `
      <!-- 1. KPI Summary Row -->
      <div class="backups-kpi-grid">
        <div class="backup-kpi-card">
          <div class="kpi-icon" style="background: rgba(16, 185, 129, 0.14); color: #10b981;">
            <i class="fa-solid fa-shield-check fa-shield-halved"></i>
          </div>
          <div class="kpi-info">
            <span class="kpi-label">Überwachte Backup-Jobs</span>
            <strong class="kpi-value">${summary.healthyJobs || 0} / ${summary.totalJobs || 0} Aktiv</strong>
            <span class="kpi-sub">Alle ${summary.totalSystems || 4} Server-Systeme eingebunden</span>
          </div>
        </div>

        <div class="backup-kpi-card">
          <div class="kpi-icon" style="background: rgba(6, 182, 212, 0.14); color: #06b6d4;">
            <i class="fa-solid fa-calendar-check"></i>
          </div>
          <div class="kpi-info">
            <span class="kpi-label">10-Tage-Erfolgsquote</span>
            <strong class="kpi-value" style="color: #6ee7b7;">${summary.successRate10d ?? 100}%</strong>
            <span class="kpi-sub">${summary.successful10dSlots || 0} von ${summary.total10dSlots || 0} Tagessicherungen erfolgreich</span>
          </div>
        </div>

        <div class="backup-kpi-card">
          <div class="kpi-icon" style="background: rgba(139, 92, 246, 0.14); color: #a78bfa;">
            <i class="fa-solid fa-boxes-stacked"></i>
          </div>
          <div class="kpi-info">
            <span class="kpi-label">Aktuelles Backup-Volumen</span>
            <strong class="kpi-value">${formatBytes(summary.totalLatestBytes)}</strong>
            <span class="kpi-sub">Tagessatz (Dumps, Volumes &amp; Snapshots)</span>
          </div>
        </div>

        <div class="backup-kpi-card">
          <div class="kpi-icon" style="background: rgba(59, 130, 246, 0.14); color: #60a5fa;">
            <i class="fa-solid fa-clock-rotate-left"></i>
          </div>
          <div class="kpi-info">
            <span class="kpi-label">Jüngste Sicherung</span>
            <strong class="kpi-value" style="font-size: 1.15rem;">${formatDateTimeDE(summary.latestBackupAt)}</strong>
            <span class="kpi-sub">Automatische Prüfung inkl. E-Mail-Warnung aktiv</span>
          </div>
        </div>
      </div>

      <!-- 2. 3-2-1 Architektur & OMV Storage-Auslastung -->
      <div class="backups-architecture-panel">
        <div class="arch-flow-col">
          <h3 class="panel-section-title"><i class="fa-solid fa-diagram-project"></i> 3-2-1 Backup-Topologie (Live-Datenfluss)</h3>
          <div class="arch-flow-steps">
            <div class="arch-step-box">
              <div class="arch-step-badge">1. Primär-Systeme (Produktiv)</div>
              <div class="arch-step-items">
                <span><i class="fa-solid fa-server" style="color:#8b5cf6;"></i> Server .97 (Paperless, Nextcloud, n8n, Firefly)</span>
                <span><i class="fa-solid fa-hard-drive" style="color:#06b6d4;"></i> OMV .251 (OpenArchiver, Pocket ID, Obsidian)</span>
                <span><i class="fa-solid fa-house-signal" style="color:#3b82f6;"></i> Home Assistant .204</span>
                <span><i class="fa-solid fa-cloud" style="color:#10b981;"></i> Strato VPS (Vitrum Pro &amp; Scheibenwischer)</span>
              </div>
            </div>
            <div class="arch-arrow"><i class="fa-solid fa-angles-right"></i></div>
            <div class="arch-step-box">
              <div class="arch-step-badge">2. Lokale Backup-Tresore (2 Festplatten)</div>
              <div class="arch-step-items">
                <span><i class="fa-solid fa-database" style="color:#6ee7b7;"></i> OMV Disk 1 (Raspi-NAS 7,3 TB)</span>
                <span><i class="fa-solid fa-clone" style="color:#67e8f9;"></i> OMV Disk 2 (NAS_2 Mirror 2,7 TB)</span>
                <span><i class="fa-solid fa-box-archive" style="color:#a78bfa;"></i> Lokaler Kopia Pull-Mirror (.251)</span>
              </div>
            </div>
            <div class="arch-arrow"><i class="fa-solid fa-angles-right"></i></div>
            <div class="arch-step-box">
              <div class="arch-step-badge">3. Offsite &amp; Cloud-Tresore (Extern)</div>
              <div class="arch-step-items">
                <span><i class="fa-brands fa-google-drive" style="color:#fde047;"></i> Google Drive (Kopia verschlüsselt .97 &amp; .251)</span>
                <span><i class="fa-solid fa-shield-halved" style="color:#6ee7b7;"></i> Strato VPS Offsite-Tresor (via NetBird VPN)</span>
              </div>
            </div>
          </div>
        </div>
        <div class="arch-disks-col">
          <h3 class="panel-section-title"><i class="fa-solid fa-chart-pie"></i> Backup-Speicherplatz (OMV NAS)</h3>
          ${disksHtml}
        </div>
      </div>

      <!-- 3. System-Filter-Leiste -->
      <div class="backups-filter-bar">
        <button type="button" class="backup-filter-pill ${activeBackupSystemFilter === 'all' ? 'active' : ''}" data-sys="all">
          <i class="fa-solid fa-layer-group"></i> Alle Systeme (${jobs.length})
        </button>
        <button type="button" class="backup-filter-pill ${activeBackupSystemFilter === 'server-97' ? 'active' : ''}" data-sys="server-97">
          <i class="fa-solid fa-server"></i> Server .97 (${countBySystem('server-97')})
        </button>
        <button type="button" class="backup-filter-pill ${activeBackupSystemFilter === 'server-251' ? 'active' : ''}" data-sys="server-251">
          <i class="fa-solid fa-hard-drive"></i> OMV .251 (${countBySystem('server-251')})
        </button>
        <button type="button" class="backup-filter-pill ${activeBackupSystemFilter === 'home-assistant' ? 'active' : ''}" data-sys="home-assistant">
          <i class="fa-solid fa-house-signal"></i> Home Assistant (${countBySystem('home-assistant')})
        </button>
        <button type="button" class="backup-filter-pill ${activeBackupSystemFilter === 'strato-vps' ? 'active' : ''}" data-sys="strato-vps">
          <i class="fa-solid fa-cloud"></i> Strato Cloud VPS (${countBySystem('strato-vps')})
        </button>
      </div>

      <!-- 4. Visuelle 10-Tage-Backup-Matrix -->
      <div class="backups-matrix-card">
        <div class="matrix-card-header">
          <div>
            <h3><i class="fa-solid fa-table-cells"></i> Backups der letzten 10 Tage (Tages-Matrix)</h3>
            <p>Jedes Feld zeigt den Tagessicherungs-Status und das gesicherte Volumen (Maus über ein Feld bewegen für Details).</p>
          </div>
          <div class="matrix-legend">
            <span><i class="fa-solid fa-square" style="color:#10b981;"></i> Lokales Archiv / Snapshot OK</span>
            <span><i class="fa-solid fa-square" style="color:#06b6d4;"></i> In Kopia Cloud / Log bestätigt</span>
            <span><i class="fa-solid fa-square" style="color:#ef4444;"></i> Fehlt / Fehler</span>
          </div>
        </div>
        <div class="matrix-table-wrapper">
          <table class="backups-matrix-table">
            <thead>
              <tr>
                <th class="matrix-job-col">Backup-Job &amp; Zeitplan</th>
                ${dayHeadersHtml}
              </tr>
            </thead>
            <tbody>
              ${matrixRowsHtml}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 5. Detaillierte System-Karten -->
      <div class="backups-systems-container">
        ${systemSectionsHtml}
      </div>

      <!-- 6. Chronologisches Backup-Protokoll der letzten 10 Tage -->
      <div class="backups-matrix-card" style="margin-top: 2rem;">
        <div class="matrix-card-header">
          <div>
            <h3><i class="fa-solid fa-list-check"></i> Letzte Backup-Läufe &amp; Archive (Letzte 10 Tage)</h3>
            <p>Chronologische Auflistung der durchgeführten Sicherungen über alle überwachten Systeme.</p>
          </div>
        </div>
        <div class="matrix-table-wrapper">
          <table class="backups-runs-table">
            <thead>
              <tr>
                <th>Zeitpunkt</th>
                <th>System</th>
                <th>Backup-Job &amp; Archiv/Snapshot</th>
                <th>Zielort</th>
                <th>Größe</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${recentRowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;

    backupsContentArea.querySelectorAll('.backup-filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeBackupSystemFilter = btn.getAttribute('data-sys') || 'all';
        renderBackupsSubpage(backupsDataCache);
      });
    });
  }

  // ==========================================================================
  // 6. Initialisierung
  // ==========================================================================
  async function init() {
    applyLanguage(currentLang); // Sprachsteuerung anwenden
    populateIconSelect(newCatIconInput); // Befülle das Dropdown in den Einstellungen
    await fetchCategories(); // Zuerst Kategorien laden (wichtig für Formular und Kachelgruppierung)
    await fetchServers();    // Dann Server laden
    if (window.location.hash === '#backups') {
      showBackupsPage();
    }
  }
  
  init();

  // Polling: Alle 30 Sekunden im Hintergrund neu laden
  setInterval(async () => {
    try {
      const response = await fetch('/api/servers');
      if (response.ok) {
        const newServers = await response.json();
        
        // Prüfen, ob sich der Status eines Servers geändert hat (online <-> offline)
        let statusChanged = false;
        if (servers && servers.length > 0) {
          for (const newS of newServers) {
            const oldS = servers.find(s => s.id === newS.id);
            if (oldS && 
                oldS.status !== 'checking' && 
                newS.status !== 'checking' && 
                oldS.status !== newS.status) {
              statusChanged = true;
              break;
            }
          }
        }
        
        servers = newServers;
        renderServersList();
        
        if (statusChanged) {
          console.log('Statusänderung erkannt! Seite wird neu geladen...');
          window.location.reload();
        }
      }
    } catch (err) {
      console.warn('Hintergrund-Aktualisierung fehlgeschlagen', err);
    }
  }, 30 * 1000);
});
