// SPDX-FileCopyrightText: 2026 Smech <smech@smech.xyz>
// SPDX-License-Identifier: AGPL-3.0-or-later
// Smix panel defaults; Plasma runs this once per user.
for (const panel of panels()) {
    for (const widget of panel.widgets(["org.kde.plasma.kickoff"])) {
        widget.currentConfigGroup = ["General"];
        widget.writeConfig("icon", "smix-logo");
        widget.reloadConfig();
    }
    for (const widget of panel.widgets(["org.kde.plasma.icontasks"])) {
        widget.currentConfigGroup = ["General"];
        widget.writeConfig("launchers", [
            "applications:systemsettings.desktop",
            "preferred://filemanager",
            "preferred://browser",
            "applications:org.kde.konsole.desktop",
        ]);
        widget.reloadConfig();
    }
}
