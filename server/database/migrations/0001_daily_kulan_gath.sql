CREATE TABLE `athletes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `athletes_name_unique` ON `athletes` (`name`);--> statement-breakpoint
CREATE TABLE `championships` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`honour_board_id` integer NOT NULL,
	`name` text NOT NULL,
	FOREIGN KEY (`honour_board_id`) REFERENCES `honour_boards`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `championships_honour_board_id_name_unique` ON `championships` (`honour_board_id`,`name`);--> statement-breakpoint
CREATE TABLE `events` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`championship_id` integer NOT NULL,
	`year` integer NOT NULL,
	`location` text NOT NULL,
	`country` text NOT NULL,
	FOREIGN KEY (`championship_id`) REFERENCES `championships`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `events_championship_id_year_unique` ON `events` (`championship_id`,`year`);--> statement-breakpoint
CREATE TABLE `honour_boards` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `honour_boards_name_unique` ON `honour_boards` (`name`);--> statement-breakpoint
CREATE TABLE `results` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`event_id` integer NOT NULL,
	`athlete_id` integer NOT NULL,
	`type` text NOT NULL,
	`place` text NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`athlete_id`) REFERENCES `athletes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `results_event_id_idx` ON `results` (`event_id`);--> statement-breakpoint
CREATE INDEX `results_athlete_id_idx` ON `results` (`athlete_id`);--> statement-breakpoint
DROP TABLE `records`;