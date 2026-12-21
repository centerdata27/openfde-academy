CREATE TABLE `learners` (
	`account` text PRIMARY KEY NOT NULL,
	`progress` text NOT NULL,
	`revision` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `posts` (
	`id` text PRIMARY KEY NOT NULL,
	`account` text NOT NULL,
	`alias` text NOT NULL,
	`topic` text NOT NULL,
	`message` text NOT NULL,
	`created` integer NOT NULL
);
