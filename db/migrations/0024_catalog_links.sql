-- Anúncio de cada loja que corresponde a este produto (id do item no Mercado Livre ou na Shopee).
alter table catalog_products add column ml_item_id text;
alter table catalog_products add column shopee_item_id text;
