import type { UserConfig } from "@commitlint/types";
import { RuleConfigSeverity } from "@commitlint/types";

const Configuration: UserConfig = {
	extends: ["@commitlint/config-conventional"],
	parserPreset: "conventional-changelog-atom",
	formatter: "@commitlint/format",
	rules: {
		"type-enum": [
			RuleConfigSeverity.Error,
			"always",
			[
				"build",
				"chore",
				"ci",
				"docs",
				"feat",
				"fix",
				"perf",
				"refactor",
				"revert",
				"style",
				"test",
			],
		],
	},
	ignores: [(commit) => commit === ""],
	defaultIgnores: true,
	helpUrl:
		"https://github.com/conventional-changelog/commitlint/#what-is-commitlint",
	prompt: {
		settings: {
			enableMultipleScopes: true,
			scopeEnumSeparator: ",",
		},
		messages: {
			type: "Select the type of change that you're committing:",
			scope: "Denote the scope of this change (e.g., component or file name):",
			subject: "Write a short, imperative description of the change:",
			body: "Provide a longer description of the change (optional):",
			breaking: "List any breaking changes (optional):",
			footer: "Add issue references (e.g., #123) (optional):",
			confirmCommit: "Are you sure you want to proceed with the commit above?",
		},
		questions: {
			type: {
				description: "Type",
				enum: {
					feat: {
						description: "A new feature",
						title: "Features",
						emoji: "✨",
					},
					fix: {
						description: "A bug fix",
						title: "Bug Fixes",
						emoji: "🐛",
					},
					docs: {
						description: "Documentation only changes",
						title: "Documentation",
						emoji: "📚",
					},
					style: {
						description:
							"Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)",
						title: "Styles",
						emoji: "💎",
					},
					refactor: {
						description:
							"A code change that neither fixes a bug nor adds a feature",
						title: "Code Refactoring",
						emoji: "📦",
					},
					perf: {
						description: "A code change that improves performance",
						title: "Performance Improvements",
						emoji: "🚀",
					},
					test: {
						description: "Adding missing tests or correcting existing tests",
						title: "Tests",
						emoji: "🚨",
					},
					build: {
						description:
							"Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)",
						title: "Builds",
						emoji: "🛠",
					},
					ci: {
						description:
							"Changes to our CI configuration files and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs)",
						title: "Continuous Integrations",
						emoji: "⚙️",
					},
					chore: {
						description: "Other changes that don't modify src or test files",
						title: "Chores",
						emoji: "♻️",
					},
					revert: {
						description: "Reverts a previous commit",
						title: "Reverts",
						emoji: "🗑",
					},
				},
				required: true,
			},
			scope: {
				description: "Scope (e.g., component or file name)",
				required: false,
			},
			subject: {
				description: "Short description (imperative, lower-case)",
				required: true,
				minLength: 3,
			},
			body: {
				description: "Longer description (press enter to skip)",
				required: false,
			},
			breaking: {
				description: "Breaking changes (describe the change)",
			},
			footer: {
				description: "Issues closed (e.g., #123)",
			},
			confirmCommit: {
				description: "Confirm commit",
			},
		},
	} as UserConfig["prompt"],
};

export default Configuration;
