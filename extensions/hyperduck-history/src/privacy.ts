import { Clipboard, open, showHUD } from "@raycast/api";
import { HYPERDUCK_FOLDER } from "./hyperduck";

/** The System Settings panel where macOS lets people manage access to folders and to data from other apps. */
const FILES_AND_FOLDERS_SETTINGS_URL =
  "x-apple.systempreferences:com.apple.settings.PrivacySecurity.extension?Privacy_FilesAndFolders";

export const ALLOW_ACCESS_TITLE = "Allow Access in System Settings";

/**
 * Opens Files & Folders with the path of Hyperduck's folder on the clipboard, ready to paste in the folder picker.
 * Only the person can give the permission: we found no macOS link or API that selects the app or the folder.
 */
export async function openAccessSettings(): Promise<void> {
  await Clipboard.copy(HYPERDUCK_FOLDER);
  await open(FILES_AND_FOLDERS_SETTINGS_URL);
  await showHUD("Folder path copied. Add the folder for Raycast: ⌘⇧G, ⌘V");
}
