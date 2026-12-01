/**
 * Controle centralizado de campanhas sazonais do Galego Burg e Pizzaria.
 *
 * REMOÇÃO RÁPIDA APÓS O NATAL:
 * Basta alterar `CHRISTMAS_THEME_ENABLED` para `false` e publicar na Vercel.
 * Toda a decoração, estilos e animações natalinas são desativados automaticamente,
 * restaurando 100% da aparência original do bio site sem resíduos visuais.
 */

export type SeasonalCampaign =
  | 'none'
  | 'christmas'
  | 'new-year'
  | 'valentines'
  | 'halloween';

// Controle principal do tema natalino (true = ativado | false = desativado)
export const CHRISTMAS_THEME_ENABLED = true;

// Preparação para futuras campanhas temporárias (usada quando CHRISTMAS_THEME_ENABLED = false)
export const FUTURE_SEASONAL_CAMPAIGN: Exclude<SeasonalCampaign, 'christmas'> = 'none';

// Campanha ativa derivada exclusivamente da configuração central
export const ACTIVE_SEASONAL_CAMPAIGN: SeasonalCampaign = CHRISTMAS_THEME_ENABLED
  ? 'christmas'
  : FUTURE_SEASONAL_CAMPAIGN;
