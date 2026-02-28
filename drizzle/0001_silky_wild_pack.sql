CREATE TABLE `game_players` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`userId` int,
	`playerName` varchar(64) NOT NULL,
	`color` varchar(16) NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	`money` int NOT NULL DEFAULT 150000,
	`isJailed` boolean NOT NULL DEFAULT false,
	`jailTurns` int NOT NULL DEFAULT 0,
	`isBankrupt` boolean NOT NULL DEFAULT false,
	`rank` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_players_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_sessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`hostUserId` int NOT NULL,
	`status` enum('waiting','active','finished') NOT NULL DEFAULT 'waiting',
	`playerCount` int NOT NULL DEFAULT 1,
	`gameState` json,
	`startedAt` timestamp,
	`finishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_sessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leaderboard` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sessionId` int NOT NULL,
	`playerName` varchar(64) NOT NULL,
	`finalMoney` int NOT NULL,
	`propertiesOwned` int NOT NULL DEFAULT 0,
	`rank` int NOT NULL,
	`gameDurationMinutes` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `leaderboard_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `property_ownership` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`playerId` int NOT NULL,
	`propertyId` varchar(32) NOT NULL,
	`houses` int NOT NULL DEFAULT 0,
	`hasHotel` boolean NOT NULL DEFAULT false,
	`isMortgaged` boolean NOT NULL DEFAULT false,
	`purchasedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `property_ownership_id` PRIMARY KEY(`id`)
);
