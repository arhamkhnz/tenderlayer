ALTER TABLE `contracts` RENAME COLUMN `gem_reference` TO `reference_number`;
--> statement-breakpoint
ALTER TABLE `contracts` ADD COLUMN `source` text DEFAULT 'gem' NOT NULL CONSTRAINT "contracts_source_check" CHECK("contracts"."source" in ('gem', 'cppp', 'state-eprocurement', 'other-portal', 'direct', 'other'));
--> statement-breakpoint
ALTER TABLE `contracts` ADD COLUMN `source_name` text CONSTRAINT "contracts_source_name_check" CHECK("contracts"."source_name" is null or (
        "contracts"."source" in ('state-eprocurement', 'other-portal', 'other')
        and length("contracts"."source_name") > 0 and "contracts"."source_name" = trim("contracts"."source_name")
        and instr("contracts"."source_name", char(0)) = 0
      ));
