-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 05-06-2026 a las 20:03:52
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `proypw3`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estudiantes`
--

CREATE TABLE `estudiantes` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `mecaebien` varchar(10) DEFAULT NULL,
  `nota1` int(11) DEFAULT NULL,
  `nota2` int(11) DEFAULT NULL,
  `nota3` int(11) DEFAULT NULL,
  `nota4` int(11) DEFAULT NULL,
  `nota5` int(11) DEFAULT NULL,
  `nota6` int(11) DEFAULT NULL,
  `nota7` int(11) DEFAULT NULL,
  `nota8` int(11) DEFAULT NULL,
  `nota9` int(11) DEFAULT NULL,
  `nota10` int(11) DEFAULT NULL,
  `estado` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `estudiantes`
--

INSERT INTO `estudiantes` (`id`, `nombre`, `mecaebien`, `nota1`, `nota2`, `nota3`, `nota4`, `nota5`, `nota6`, `nota7`, `nota8`, `nota9`, `nota10`, `estado`) VALUES
(1, 'RENE Juan Aroyo', 'No', 60, 1, 23, 3, 32, 4, 3, 2, 21, 31, 'aprobado'),
(2, 'Juan Mamani Quiape', 'Si', 60, 10, 12, 12, 12, 43, 54, 42, 12, 21, 'aprobado'),
(3, 'Ana Maria Perez', 'Si', 67, 90, 78, 90, 90, 89, 78, 98, 88, 89, NULL),
(4, 'Pepito Perez Lopez', 'No', 70, 80, 90, 60, 50, 80, 70, 60, 90, 100, 'aprobado'),
(7, 'Ramiro Ovando', NULL, 33, 43, 45, 100, 32, 32, 12, 50, 21, 21, NULL),
(8, 'Juan Quispe Mamani', NULL, 0, 0, 0, 0, 0, 0, 0, 0, 0, 43, NULL),
(9, 'Maria de Los Angeles', NULL, 0, 0, 0, 0, 0, 0, 0, 0, 43, 0, NULL),
(10, 'Nuevo estudiante', NULL, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'reprobado');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `log_accesos`
--

CREATE TABLE `log_accesos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `ip` varchar(100) DEFAULT NULL,
  `evento` varchar(20) DEFAULT NULL,
  `browser` text DEFAULT NULL,
  `fecha_hora` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `log_accesos`
--

INSERT INTO `log_accesos` (`id`, `usuario_id`, `ip`, `evento`, `browser`, `fecha_hora`) VALUES
(1, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 15:43:21'),
(2, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 19:22:25'),
(3, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 19:29:42'),
(4, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 19:33:18'),
(5, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 19:35:11'),
(6, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 20:21:27'),
(7, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 20:50:05'),
(8, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 20:50:05'),
(9, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 21:27:36'),
(10, 4, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 21:42:16'),
(11, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 22:04:58'),
(12, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 22:06:28'),
(13, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 22:07:00'),
(14, 2, '::1', 'INGRESO', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36', '2026-06-04 22:16:33');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reporte_estudiantes`
--

CREATE TABLE `reporte_estudiantes` (
  `id` int(11) NOT NULL,
  `estudiante_id` int(11) DEFAULT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `accion` varchar(20) DEFAULT NULL,
  `fecha` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `reporte_estudiantes`
--

INSERT INTO `reporte_estudiantes` (`id`, `estudiante_id`, `nombre`, `accion`, `fecha`) VALUES
(1, 1, 'RENE Juan Aroyo', 'reprobado', '2026-06-03 15:35:49'),
(2, 2, 'Juan Mamani Quiape', 'reprobado', '2026-06-03 15:36:36'),
(3, 1, 'RENE Juan Aroyo', 'pensando', '2026-06-03 15:43:38'),
(4, 1, 'RENE Juan Aroyo', 'pensando', '2026-06-03 15:50:39'),
(5, 1, 'RENE Juan Aroyo', 'pensando', '2026-06-03 15:50:39'),
(6, 2, 'Juan Mamani Quiape', 'reprobado', '2026-06-03 15:50:50'),
(7, 2, 'Juan Mamani Quiape', 'reprobado', '2026-06-03 15:50:50'),
(8, 1, 'RENE Juan Aroyo', 'reprobado', '2026-06-03 15:54:01'),
(9, 3, 'Ana Maria Perez', 'pensando', '2026-06-03 15:54:07'),
(10, 4, 'Pepito Perez Lopez', 'aprobado', '2026-06-03 15:55:58'),
(11, 1, 'RENE Juan Aroyo', 'reprobado', '2026-06-03 16:53:06'),
(12, 1, 'RENE Juan Aroyo', 'aprobado', '2026-06-03 18:23:23'),
(13, 4, 'Pepito Perez Lopez', 'pensando', '2026-06-03 18:56:48'),
(14, 10, 'Nuevo estudiante', 'reprobado', '2026-06-03 21:32:37'),
(15, 2, 'Juan Mamani Quiape', 'aprobado', '2026-06-04 10:05:03'),
(16, 1, 'RENE Juan Aroyo', 'pensando', '2026-06-04 15:35:27');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `usuario` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `rol` varchar(20) DEFAULT 'usuario'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `usuario`, `password`, `rol`) VALUES
(1, 'admin', '$2b$10$SeLt52xiNqLyn8Gcg2g57uZCpszdVNgiHQbY48P2dqgHuPI7HLM2m', 'usuario'),
(2, 'yamil', '$2b$10$az4C7fMCs0IjosK6lvDUruN1A91KuPEX1Swvmc0MR44KMQicQkd66', 'usuario'),
(3, '', '$2b$10$Vxpj9JiY6EdOotzT/7E2/ee4H80emMnAiGlZBkpDkGqcTRO0Xj2Fe', 'usuario'),
(4, 'yamile', '$2b$10$TLzXKjjPqTsircV7q85HfejBpB.18X6uwsZ0HLgVBhabNJwQ76gja', 'usuario');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `estudiantes`
--
ALTER TABLE `estudiantes`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `log_accesos`
--
ALTER TABLE `log_accesos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `reporte_estudiantes`
--
ALTER TABLE `reporte_estudiantes`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `usuario` (`usuario`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `estudiantes`
--
ALTER TABLE `estudiantes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `log_accesos`
--
ALTER TABLE `log_accesos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `reporte_estudiantes`
--
ALTER TABLE `reporte_estudiantes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
