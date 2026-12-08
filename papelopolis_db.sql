-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 07-12-2026 a las 15:02:17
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
-- Base de datos: `papelopolis_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedidos`
--

CREATE TABLE `detalle_pedidos` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `detalle_pedidos`
--

INSERT INTO `detalle_pedidos` (`id`, `pedido_id`, `producto_id`, `cantidad`, `precio_unitario`) VALUES
(1, 1, 1, 1, 49.00),
(2, 1, 3, 1, 65.00),
(3, 2, 3, 1, 65.00),
(4, 2, 2, 2, 147.00),
(5, 3, 4, 1, 89.00),
(6, 3, 1, 1, 49.00),
(7, 4, 3, 1, 65.00),
(8, 4, 2, 1, 147.00),
(9, 4, 1, 2, 49.00),
(10, 5, 1, 1, 49.00),
(11, 5, 21, 2, 140.00),
(12, 6, 21, 1, 140.00),
(13, 6, 14, 1, 99.00),
(14, 6, 19, 1, 150.00),
(15, 6, 24, 1, 34.00),
(16, 6, 22, 1, 550.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `total` decimal(10,2) NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `folio` varchar(20) DEFAULT NULL,
  `entrega` varchar(255) DEFAULT 'Recoger en tienda',
  `metodo_pago` varchar(50) DEFAULT 'Tarjeta',
  `estado` varchar(50) DEFAULT 'En preparación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `usuario_id`, `total`, `fecha`, `folio`, `entrega`, `metodo_pago`, `estado`) VALUES
(1, 2, 139.00, '2026-11-26 17:28:27', NULL, 'Recoger en tienda', 'Tarjeta', 'En preparación'),
(2, 2, 359.00, '2026-11-26 18:08:56', 'PAP-00002', 'Recoger en sucursal Papelópolis', 'efectivo', 'En preparación'),
(3, 2, 163.00, '2026-11-27 03:21:10', 'PAP-00003', 'Envío (Zona 1: Centro / Local) a: calle 12 de octubre, Col. tepotzotlan, CP 54650', 'efectivo', 'En preparación'),
(4, 1, 310.00, '2026-12-02 17:56:17', 'PAP-00004', 'Recoger en sucursal Papelópolis', 'efectivo', 'En preparación'),
(5, 2, 329.00, '2026-12-03 17:40:50', 'PAP-00005', 'Recoger en sucursal Papelópolis', 'transferencia', 'En preparación'),
(6, 2, 973.00, '2026-12-03 18:08:28', 'PAP-00006', 'Recoger en sucursal Papelópolis', 'transferencia', 'En preparación');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `categoria` varchar(80) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `imagen` varchar(255) DEFAULT NULL,
  `oferta` varchar(150) DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `categoria`, `precio`, `stock`, `imagen`, `oferta`) VALUES
(1, 'Gomas blandas de colores pastel', 'Borradores', 49.00, 15, '/imagenes/Gomas blandas de colores pastel.webp', '10% de descuento para clientes frecuentes'),
(2, 'Plumones BIC paquete de 24 pzs', 'Plumones', 147.00, 12, '/imagenes/Plumones_Bic.webp', ''),
(3, 'Cuaderno de notas', 'Cuadernos', 65.00, 27, '/imagenes/Cuaderno_Notas.jpg', 'Ideal para la escuela'),
(4, 'Lápices de colores', 'Colores', 89.00, 11, '/imagenes/Lapices_de_colores.webp', ''),
(6, 'Paquete de hojas blancas  500pz', 'Materiales', 106.00, 15, '/imagenes/Paquete_de_hojas.webp', ''),
(7, 'Pquete de Prit 5pz', 'Materiales', 332.00, 12, '/imagenes/Prit5pz.webp', ''),
(8, 'Paquete de 500 Hojas color astel', 'Materiales', 134.00, 89, '/imagenes/Hojascolorpatel.webp', ''),
(9, 'Paquete de lápices 12pz', 'Materiales', 49.00, 34, '/imagenes/Paquetedelapices.webp', ''),
(10, 'Plumas bic negras 4pz', 'Materiales', 35.00, 8, '/imagenes/Plumasbic.webp', ''),
(11, 'Plumas bic Paquete de 50pz', 'Materiales', 230.00, 67, '/imagenes/Plumaspaquete.webp', ''),
(12, 'Etiquetas 40pz', 'Materiales', 50.00, 21, '/imagenes/etiquetas.webp', ''),
(13, 'Rollo de Contac 20M', 'Materiales', 128.00, 5, '/imagenes/contac.webp', ''),
(14, 'Paquete de fomy 24pz', 'Materiales', 99.00, 11, '/imagenes/Paquetefomy.webp', ''),
(15, 'Plumas de gel de colores 10pz', 'Materiales', 48.00, 3, '/imagenes/Plumascolores.webp', ''),
(16, 'Paquete de 60pz de plumas de colores', 'Materiales', 459.00, 5, '/imagenes/Plumaspaquetecolor.webp', ''),
(17, 'Paquete de tijeras con figuras 4pz', 'Materiales', 59.00, 6, '/imagenes/tijerasfiguras.webp', ''),
(18, 'Tijera escolar', 'Materiales', 15.00, 12, '/imagenes/tijeraescolar.webp', ''),
(19, 'Lapicera de pusheen', 'Materiales', 150.00, 1, '/imagenes/lapicerapusheen.webp', ''),
(20, 'Lapicera de one pice', 'Materiales', 180.00, 3, '/imagenes/lapiceraone.webp', ''),
(21, 'Lapicera de dragon ball', 'Materiales', 140.00, 0, '/imagenes/lapiceraball.webp', ''),
(22, 'Mochila grande de one pice', 'Materiales', 550.00, 1, '/imagenes/mochilaone.webp', ''),
(23, 'Paquete de 4pz de reglas de colores', 'Materiales', 45.00, 5, '/imagenes/reglas.webp', ''),
(24, 'Paquete de sacapuntas de metal 6pz', 'Materiales', 34.00, 2, '/imagenes/sacametal.webp', ''),
(25, 'Paquete de 4pz de sacapuntas con goma', 'Materiales', 78.00, 3, '/imagenes/sacagoma.webp', ''),
(26, 'Paquete de 36pz de Paw Patrol', 'Materiales', 235.00, 3, '/imagenes/gomapaw.webp', ''),
(27, 'Goma de pluma', 'Materiales', 20.00, 5, '/imagenes/gomalapiz.webp', ''),
(28, 'Paquete de gomas 2pz Factis', 'Materiales', 34.00, 14, '/imagenes/gomabuena.webp', ''),
(29, 'Paquete de 3pz de reglas de metal', 'Materiales', 30.00, 3, '/imagenes/reglametal.webp', ''),
(30, 'Juego geométrico de colores', 'Materiales', 72.00, 3, '/imagenes/juego.webp', ''),
(31, 'Colores mapita', 'Materiales', 28.00, 4, '/imagenes/mapita.webp', ''),
(32, 'Acuarelas pelikan', 'Materiales', 28.00, 5, '/imagenes/acuarelas.webp', ''),
(33, 'Paquete de pinturas vinci de 6pz', 'Materiales', 70.00, 2, '/imagenes/pinturasvinci.webp', '');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(120) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `rol` enum('cliente','admin') DEFAULT 'cliente',
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `correo`, `contrasena`, `rol`, `creado_en`) VALUES
(1, 'Administrador', 'admin@papelopolis.com', 'admin123', 'admin', '2026-11-26 03:27:32'),
(2, 'Alejandro', 'alejandro@gmail.com', '123456', 'cliente', '2026-11-26 17:12:55'),
(3, 'kayla', 'kayla@gmail.com', '565656', 'cliente', '2026-11-27 03:18:31');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD CONSTRAINT `detalle_pedidos_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`),
  ADD CONSTRAINT `detalle_pedidos_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
