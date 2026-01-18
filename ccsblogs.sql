-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 18, 2026 at 03:19 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ccsblogs`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `username`, `password`) VALUES
(2, 'CCSDeptAdmin2026', '$2y$10$5uhyQozl6pwYzwvyANjpoet3rjlPkNXG3bJsLQRolDMyua0Jn3UP.');

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(50) DEFAULT NULL,
  `content` text NOT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `is_special` tinyint(1) DEFAULT 0,
  `embed_link` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `title`, `category`, `content`, `image_path`, `created_at`, `is_special`, `embed_link`) VALUES
(2, 'Congratulations Perpetualite!', 'Announcement', 'The University of Perpetual Help System DALTA proudly receives an outstanding 4 Stars Overall Rating from the prestigious QS Stars Rating System — a global benchmark of academic excellence, innovation, and impact!\r\n\r\n#UPHSD #QSRating #ExcellenceInEducation\r\n#ProudPerpetualites', 'post_6965ab4c114349.35678955.jpg', '2023-10-10 02:00:00', 1, NULL),
(5, 'CCS Department', 'Announcement', 'The CCSC, as the mother organization of the College of Computer Studies Department, is dedicated to representing the student body, creating opportunities, and leading initiatives that inspire growth, collaboration, and excellence. This year, our officers are ready to listen, to serve, and to lead with passion and heart for the entire CCS community. Together, we will continue to push boundaries, explore new innovations, and build a future where technology empowers every student.💛💙', 'post_6965ef5b42e530.56451289.jpg', '2023-10-10 02:00:00', 0, NULL),
(6, '🎉 Happy Birthday, Judith Grace Portalito! 🥳', 'Event', 'Warmest birthday wishes to our dedicated and hardworking President of the CCSC Mother Organization. Your leadership, commitment, and passion truly inspire the entire College of Computer Studies. You bring unity, positivity, and strength to the organization, making every challenge easier and every success more meaningful.\r\n\r\nThank you for your tireless efforts and for always leading with heart and purpose. We are truly grateful for all that you do for the CCS community.\r\n\r\nMay your special day be filled with joy, love, and wonderful memories.\r\n\r\nWith love, your CCS Family! 💙✨', 'post_6965f68fc68166.80520892.jpg', '2023-10-10 02:00:00', 0, ''),
(15, 'CCS Updates', 'Happenings', '', '', '2022-01-01 04:00:00', 0, '<iframe src=\"https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fccsuphsdmolino1%2Fposts%2Fpfbid0sXG5zuhbwimxRERg578AFXjsPy3QhJrim7CdB71Y5uBrzUFNinA2R8eD9YsmHsCNl&show_text=true&width=500\" width=\"500\" height=\"250\" style=\"border:none;overflow:hidden\" scrolling=\"no\" frameborder=\"0\" allowfullscreen=\"true\" allow=\"autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share\"></iframe>'),
(16, 'CCS Updates', 'Happenings', '', '', '2022-01-01 04:00:00', 0, '<iframe src=\"https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fccsuphsdmolino1%2Fposts%2Fpfbid0AK65wKa7eS6A6GHj5KoVcHSG69R1QVW4BRtfUSVDCMjA9pnWktv3gG4vjQyEizK2l&show_text=true&width=500\" width=\"500\" height=\"250\" style=\"border:none;overflow:hidden\" scrolling=\"no\" frameborder=\"0\" allowfullscreen=\"true\" allow=\"autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share\"></iframe>'),
(19, 'CCS Updates', 'Happenings', '', NULL, '2026-01-14 10:28:38', 0, '<iframe src=\"https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fccsuphsdmolino1%2Fposts%2Fpfbid036vwmUtGZRv5kpmbSjGbGvB3UEd1MTY29bGoJeS5C4pppCdiB86gmr6Zvqw6ov4kel&show_text=true&width=500\" width=\"500\" height=\"772\" style=\"border:none;overflow:hidden\" scrolling=\"no\" frameborder=\"0\" allowfullscreen=\"true\" allow=\"autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share\"></iframe>');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
