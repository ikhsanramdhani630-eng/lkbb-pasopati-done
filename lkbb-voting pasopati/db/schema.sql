-- ============================================================
-- LKBB Voting - schema untuk database production (MySQL 8+)
-- Jalankan sekali di database baru sebelum deploy:
--   mysql -h <DB_HOST> -P <DB_PORT> -u <DB_USER> -p <DB_NAME> < db/schema.sql
-- ============================================================

CREATE TABLE IF NOT EXISTS `teams` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `nama_pasukan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sekolah` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tingkatan` enum('SD','SMP','SMA','PURNA') COLLATE utf8mb4_unicode_ci NOT NULL,
  `foto` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `total_vote` int NOT NULL DEFAULT '0',
  `password` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `transactions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `team_id` bigint unsigned NOT NULL,
  `voter_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jumlah_vote` int NOT NULL,
  `nominal` int NOT NULL,
  `status` enum('PENDING','PAID','EXPIRED','CANCELLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `paid_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `transactions_order_id_unique` (`order_id`),
  KEY `idx_transactions_team_status` (`team_id`,`status`),
  KEY `idx_transactions_voter_status` (`voter_name`,`status`),
  CONSTRAINT `transactions_team_id_foreign` FOREIGN KEY (`team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed 50 pasukan (idempotent, aman dijalankan ulang)

INSERT IGNORE INTO `teams` (`id`, `nama_pasukan`, `sekolah`, `tingkatan`, `foto`, `total_vote`, `password`, `created_at`, `updated_at`) VALUES (1,'MIS RAUDLATUL WILDAN A','MIS RAUDLATUL WILDAN A','SD','1.jpg',0,'LKBBPASKIBRA4821',NULL,NULL),(2,'MIS NURUL AMIN','MIS NURUL AMIN','SD','2.jpg',0,'NILAILKBB7392',NULL,NULL),(3,'MIS DARUSSALAM','MIS DARUSSALAM','SD','3.jpg',0,'PASOPATI2026PASKIBRA1856',NULL,NULL),(4,'SDN PANCAWATI 01','SDN PANCAWATI 01','SD','4.jpg',0,'PASKIBRA57382641',NULL,NULL),(5,'MIS RAUDLATUL WILDAN B','MIS RAUDLATUL WILDAN B','SD','5.jpg',0,'LKBBNILAI9037',NULL,NULL),(6,'SDIT BIRRU WATTAQWA','SDIT BIRRU WATTAQWA','SD','6.jpg',0,'PASOPATI2026LKBB6284',NULL,NULL),(7,'SDN CITAPEN 01','SDN CITAPEN 01','SD','7.jpg',0,'NILAI57381529',NULL,NULL),(8,'SDN SETIA DARMA','SDN SETIA DARMA','SD','8.jpg',0,'PASKIBRALKBB3740',NULL,NULL),(9,'MI AL-GHIFARI A','MI AL-GHIFARI A','SD','9.jpg',0,'PASOPATI2026NILAI8163',NULL,NULL),(10,'MI AL-GHFARI B','MI AL-GHFARI B','SD','10.jpg',0,'LKBB57379524',NULL,NULL),(11,'SMPN 12 KOTA BOGOR','SMPN 12 KOTA BOGOR','SMP','11.jpg',0,'NILAI PASKIBRA6281',NULL,NULL),(12,'MTS FATHAN MUBINA','MTS FATHAN MUBINA','SMP','12.jpg',0,'PASOPATI202657384307',NULL,NULL),(13,'SMPN 2 CIAWI','SMPN 2 CIAWI','SMP','13.jpg',0,'PASKIBRANILAI5916',NULL,NULL),(14,'SMPN 18 KOTA BOGOR','SMPN 18 KOTA BOGOR','SMP','14.jpg',0,'LKBBPASOPATI20264832',NULL,NULL),(15,'SMPN 1 CISARUA','SMPN 1 CISARUA','SMP','15.jpg',0,'5738NILAI7205',NULL,NULL),(16,'SMPN 1 CIAWI A','SMPN 1 CIAWI A','SMP','16.jpg',0,'PASKIBRA PASOPATI20263918',NULL,NULL),(17,'SMPN 1 ATAP CARINGIN','SMPN 1 ATAP CARINGIN','SMP','17.jpg',0,'NILAILKBB2649',NULL,NULL),(18,'SMP PGRI TUGU 207','SMP PGRI TUGU 207','SMP','18.jpg',0,'5738LKBB8135',NULL,NULL),(19,'MTS FATHUSSA\'ADAH','MTS FATHUSSA\'ADAH','SMP','19.jpg',0,'PASOPATI2026PASKIBRA9274',NULL,NULL),(20,'SMP BINA PUTERA BOGOR','SMP BINA PUTERA BOGOR','SMP','20.jpg',0,'PASKIBRA57384620',NULL,NULL),(21,'SMP KUSUMA BANGSA BOGOR','SMP KUSUMA BANGSA BOGOR','SMP','21.jpg',0,'LKBBNILAI1573',NULL,NULL),(22,'SMPN 2 CIGOMBONG','SMPN 2 CIGOMBONG','SMP','22.jpg',0,'PASOPATI2026LKBB4906',NULL,NULL),(23,'MTS INSAN TAQWA','MTS INSAN TAQWA','SMP','23.jpg',0,'NILAI57387314',NULL,NULL),(24,'SMPN 1 CIAWI B','SMPN 1 CIAWI B','SMP','24.jpg',0,'PASKIBRALKBB8529',NULL,NULL),(25,'SMPN 1 CARINGIN','SMPN 1 CARINGIN','SMP','25.jpg',0,'PASOPATI2026NILAI3068',NULL,NULL),(26,'MTS AR ROSYID 2','MTS AR ROSYID 2','SMP','26.jpg',0,'LKBB57384197',NULL,NULL),(27,'MTS DARUL FALAH CITEUREUP','MTS DARUL FALAH CITEUREUP','SMP','27.jpg',0,'NILAI PASKIBRA5026',NULL,NULL),(28,'MTS TARBIYATUL AZHAR','MTS TARBIYATUL AZHAR','SMP','28.jpg',0,'PASOPATI202657386219',NULL,NULL),(29,'SMP ASSYUJA\'IYAH','SMP ASSYUJA\'IYAH','SMP','29.jpg',0,'PASKIBRANILAI7438',NULL,NULL),(30,'MTS SIROJUL IHSAN','MTS SIROJUL IHSAN','SMP','30.jpg',0,'LKBBPASOPATI20269521',NULL,NULL),(31,'SMK WIKRAMA BOGOR','SMK WIKRAMA BOGOR','SMA','31.jpg',0,'5738NILAI1846',NULL,NULL),(32,'SMKN 1 PUNCAK CISARUA','SMKN 1 PUNCAK CISARUA','SMA','32.jpg',0,'PASKIBRAPASOPATI20265703',NULL,NULL),(33,'SMK BHAKTI CANDRA','SMK BHAKTI CANDRA','SMA','33.jpg',0,'NILAILKBB9184',NULL,NULL),(34,'SMK YASBAM','SMK YASBAM','SMA','34.jpg',0,'5738LKBB3627',NULL,NULL),(35,'SMK MUHAMMADIYAH CILEUNGSI','SMK MUHAMMADIYAH CILEUNGSI','SMA','35.jpg',0,'PASOPATI2026PASKIBRA5419',NULL,NULL),(36,'MA SIROJUL ATHFAL B','MA SIROJUL ATHFAL B','SMA','36.jpg',0,'PASKIBRA57389062',NULL,NULL),(37,'SMA PARADIGMA TANGERANG','SMA PARADIGMA TANGERANG','SMA','37.jpg',0,'LKBBNILAI4268',NULL,NULL),(38,'SMKN 4 BEKASI B','SMKN 4 BEKASI B','SMA','38.jpg',0,'PASOPATI2026LKBB7531',NULL,NULL),(39,'SMK KUSUMA BANGSA YASTIA','SMK KUSUMA BANGSA YASTIA','SMA','39.jpg',0,'NILAI57382946',NULL,NULL),(40,'MAN 6 JAKARTA','MAN 6 JAKARTA','SMA','40.jpg',0,'PASKIBRALKBB6105',NULL,NULL),(41,'SMAS HARAPAN BANGSA','SMAS HARAPAN BANGSA','SMA','41.jpg',0,'PASOPATI2026NILAI4827',NULL,NULL),(42,'SMK BHAKTI INSANI','SMK BHAKTI INSANI','SMA','42.jpg',0,'LKBB57383619',NULL,NULL),(43,'SMK BINA MANDIRI BOGOR','SMK BINA MANDIRI BOGOR','SMA','43.jpg',0,'NILAIPASKIBRA2750',NULL,NULL),(44,'SMAN 1 CIJERUK','SMAN 1 CIJERUK','SMA','44.jpg',0,'PASOPATI202657384186',NULL,NULL),(45,'SMK CITRAPATA','SMK CITRAPATA','SMA','45.jpg',0,'PASKIBRANILAI9362',NULL,NULL),(46,'SMKN 4 BEKASI A','SMKN 4 BEKASI A','SMA','46.jpg',0,'LKBBPASOPATI20267418',NULL,NULL),(47,'SMK BINA PROFESI','SMK BINA PROFESI','SMA','47.jpg',0,'5738NILAI5209',NULL,NULL),(48,'MA SIROJUL ATHFAL A','MA SIROJUL ATHFAL A','SMA','48.jpg',0,'PASKIBRAPASOPATI20268147',NULL,NULL),(49,'SMA TUNAS HARAPAN','SMA TUNAS HARAPAN','SMA','49.jpg',0,'NILAIPASKIBRA3641',NULL,NULL),(50,'MA AL-FURQONIAH','MA AL-FURQONIAH','SMA','50.jpg',0,'5738LKBB9072',NULL,NULL);


-- Migration: tambahkan password pasukan untuk database yang sudah ada
ALTER TABLE `teams`
  ADD COLUMN IF NOT EXISTS `password` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL AFTER `total_vote`;

UPDATE `teams` SET `password`='LKBBPASKIBRA4821' WHERE `id`=1 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAILKBB7392' WHERE `id`=2 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026PASKIBRA1856' WHERE `id`=3 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRA57382641' WHERE `id`=4 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBBNILAI9037' WHERE `id`=5 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026LKBB6284' WHERE `id`=6 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAI57381529' WHERE `id`=7 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRALKBB3740' WHERE `id`=8 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026NILAI8163' WHERE `id`=9 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBB57379524' WHERE `id`=10 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAI PASKIBRA6281' WHERE `id`=11 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI202657384307' WHERE `id`=12 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRANILAI5916' WHERE `id`=13 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBBPASOPATI20264832' WHERE `id`=14 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='5738NILAI7205' WHERE `id`=15 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRA PASOPATI20263918' WHERE `id`=16 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAILKBB2649' WHERE `id`=17 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='5738LKBB8135' WHERE `id`=18 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026PASKIBRA9274' WHERE `id`=19 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRA57384620' WHERE `id`=20 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBBNILAI1573' WHERE `id`=21 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026LKBB4906' WHERE `id`=22 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAI57387314' WHERE `id`=23 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRALKBB8529' WHERE `id`=24 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026NILAI3068' WHERE `id`=25 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBB57384197' WHERE `id`=26 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAI PASKIBRA5026' WHERE `id`=27 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI202657386219' WHERE `id`=28 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRANILAI7438' WHERE `id`=29 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBBPASOPATI20269521' WHERE `id`=30 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='5738NILAI1846' WHERE `id`=31 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRAPASOPATI20265703' WHERE `id`=32 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAILKBB9184' WHERE `id`=33 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='5738LKBB3627' WHERE `id`=34 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026PASKIBRA5419' WHERE `id`=35 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRA57389062' WHERE `id`=36 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBBNILAI4268' WHERE `id`=37 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026LKBB7531' WHERE `id`=38 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAI57382946' WHERE `id`=39 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRALKBB6105' WHERE `id`=40 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI2026NILAI4827' WHERE `id`=41 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBB57383619' WHERE `id`=42 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAIPASKIBRA2750' WHERE `id`=43 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASOPATI202657384186' WHERE `id`=44 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRANILAI9362' WHERE `id`=45 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='LKBBPASOPATI20267418' WHERE `id`=46 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='5738NILAI5209' WHERE `id`=47 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='PASKIBRAPASOPATI20268147' WHERE `id`=48 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='NILAIPASKIBRA3641' WHERE `id`=49 AND (`password` IS NULL OR `password`='');
UPDATE `teams` SET `password`='5738LKBB9072' WHERE `id`=50 AND (`password` IS NULL OR `password`='');
