import { strings } from "./i18n";

export interface ClaudeCodeSettings {
	claudeBinaryPath: string;
	workingDirectory: string;
	quickAskModel: string;
	autoOpenOnStartup: boolean;
	resumeLastSession: boolean;
	persistentTmuxSession: boolean;
	fontSize: number;
	fontFamily: string;
	fontWeight: string;
	letterSpacing: number;
	lineHeight: number;
	mcpServerEnabled: boolean;
	mcpServerPort: number;
	mcpReadOnly: boolean;
	mcpToken: string;
	mcpLastPort: number;
	skipPermissions: boolean;
	scrollback: number;
	claudeMdOfferShown: boolean;
}

export const DEFAULT_SETTINGS: ClaudeCodeSettings = {
	claudeBinaryPath: "claude",
	workingDirectory: "",
	quickAskModel: "",
	autoOpenOnStartup: false,
	resumeLastSession: true,
	persistentTmuxSession: false,
	fontSize: 14,
	fontFamily: "monospace",
	fontWeight: "normal",
	letterSpacing: 0,
	lineHeight: 1,
	mcpServerEnabled: true,
	mcpServerPort: 27123,
	mcpReadOnly: false,
	mcpToken: "",
	mcpLastPort: 0,
	skipPermissions: false,
	scrollback: 5000,
	claudeMdOfferShown: false,
};

export const CLAUDE_TERMINAL_VIEW_TYPE = "claude-code-terminal";
export const CLAUDE_ICON = "bot";

export const QUICK_ASK_MODELS: [string, string][] = [
	["", strings.settings.quickAskModel.defaultOption],
	["claude-haiku-5-5", "Haiku 5.5"],
	["claude-sonnet-5-6", "Sonnet 5.6"],
	["claude-opus-5-6", "Opus 5.6"],
	["claude-fable-5-2", "Fable 5.2"],
];

// Saved model IDs that have left the dropdown, mapped to their current equivalent.
export const RETIRED_QUICK_ASK_MODELS: Record<string, string> = {
	"claude-haiku-4-5-20251001": "claude-haiku-5-5",
	"claude-sonnet-5": "claude-sonnet-5-6",
	"claude-sonnet-5-5": "claude-sonnet-5-6",
	"claude-opus-5": "claude-opus-5-6",
	"claude-opus-5-5": "claude-opus-5-6",
	"claude-fable-5": "claude-fable-5-2",
	"claude-fable-5-1": "claude-fable-5-2",
};

export interface PtySessionOptions {
	claudePath: string;
	workingDirectory: string;
	resumeLastSession: boolean;
	skipPermissions: boolean;
	cols: number;
	rows: number;
	/** macOS/Linux only: run Claude inside this tmux session instead of directly. */
	tmux?: TmuxSessionTarget;
}

export interface TmuxSessionTarget {
	tmuxPath: string;
	sessionName: string;
}

export interface PrintModeOptions {
	claudePath: string;
	workingDirectory: string;
	model?: string;
	timeoutMs?: number;
	disallowedTools?: string[];
}

export interface PrintModeResult {
	success: boolean;
	text: string;
	error?: string;
}
