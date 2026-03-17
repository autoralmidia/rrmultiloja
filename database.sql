-- Criação do Banco de Dados
CREATE DATABASE se_nao_existir rrmultiloja CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rrmultiloja;

-- Tabela para os Textos Principais e Capa (Configurações Gerais)
CREATE TABLE configuracoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hero_title VARCHAR(255) NOT NULL,
    hero_subtitle TEXT NOT NULL,
    hero_image VARCHAR(500) NOT NULL,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Inserindo os dados padrão da Landing Page
INSERT INTO configuracoes (hero_title, hero_subtitle, hero_image) 
VALUES ('Sua Obra Merece o <span>Melhor</span>', 'Materiais elétricos, hidráulicos, iluminação e ferramentas de alta qualidade para profissionais e consumidores exigentes em Cianorte.', 'img/bg.jpg');

-- Tabela para as Ofertas do Carrossel
CREATE TABLE ofertas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    price_html TEXT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    ordem INT DEFAULT 0,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserindo as 6 ofertas iniciais
INSERT INTO ofertas (title, description, price_html, image_url, ordem) VALUES 
('Furadeira Bosch', 'FURADEIRA IMP GSB 450 RE 450W 127V + 3 BROCAS BOSCH', 'De R$ 347,00 por<br><strong>5X de R$ 69,40</strong><br>ou R$ 347,00 à vista', 'img/1.png', 1),
('Esmerilhadeira Vonder', 'ESMERILHADEIRA 4.1/2" 750W 127V', 'De R$ 510,30 por<br><strong>7X de R$ 72,90</strong><br>ou R$ 510,30 à vista', 'img/2.png', 2),
('Furadeira de Impacto', 'FURADEIRA DE IMPACTO 1/2 - FIV550N - 550W VONDER', 'De R$ 449,40 por<br><strong>6X de R$ 74,90</strong><br>ou R$ 449,40 à vista', 'img/3.jpg', 3),
('Caixa de Ferramentas', 'CAIXA DE FERRAMENTAS 05 GAVETAS 50X19X20 VONDER', 'Por Apenas<br><strong>3X de R$ 45,30</strong><br>ou R$ 135,90 à vista', 'img/4.png', 4),
('Ducha Eletrônica', 'DUCHA ELETRONICA ND 220V 7700W ZAGONEL', 'Por Apenas<br><strong>R$ 127,92</strong><br>à vista', 'img/5.png', 5),
('Chuveiro Lorenzetti', 'CHUV. ACQUA DUO ELETR. 220V 7800W PR/FSC', 'Por Apenas<br><strong>10X de R$ 87,90</strong><br>ou R$ 739,90 à vista', 'img/6.png', 6);

-- Tabela para os Usuários do Painel
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserindo o usuário padrão (A senha será convertida para hash via PHP futuramente, aqui está em texto puro temporariamente ou já podemos considerar que o PHP fará a verificação)
-- Para maior segurança, usamos MD5 ou BCRYPT no PHP. Por enquanto, deixei a base pronta.
INSERT INTO usuarios (username, password_hash) VALUES ('rrmultiloja', 'rrmultiloja2026');
