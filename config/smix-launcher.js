// SPDX-FileCopyrightText: 2026 Smech <smech@smech.xyz>
// SPDX-License-Identifier: AGPL-3.0-or-later
// Put the Smix logo on the application launcher (Plasma runs this once per user).
for (const panel of panels()) {
    for (const widget of panel.widgets(["org.kde.plasma.kickoff"])) {
        widget.currentConfigGroup = ["General"];
        widget.writeConfig("icon", "smix-logo");
        widget.reloadConfig();
    }
}
