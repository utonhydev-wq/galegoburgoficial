import React from 'react';
import { CHRISTMAS_THEME_ENABLED, FUTURE_SEASONAL_CAMPAIGN, type SeasonalCampaign } from './themeConfig';
import {
  ChristmasBackgroundEffects,
  ChristmasLogoDecoration,
  ChristmasCardAccent,
  type ChristmasAccentSlot,
} from './christmas/ChristmasEffects';

export type SeasonalCardSlot =
  | '99food'
  | 'instagram'
  | 'maps'
  | 'review'
  | 'location'
  | 'highlight'
  | 'footer';

export const isChristmasThemeActive: boolean = CHRISTMAS_THEME_ENABLED;

export function getActiveCampaign(): SeasonalCampaign {
  if (CHRISTMAS_THEME_ENABLED) {
    return 'christmas';
  }
  return FUTURE_SEASONAL_CAMPAIGN;
}

/**
 * Classe aplicada ao container raiz somente quando uma campanha sazonal está ativa.
 * Quando `CHRISTMAS_THEME_ENABLED = false`, retorna string vazia e remove todo o tema.
 */
export function getSeasonalRootClass(): string {
  if (CHRISTMAS_THEME_ENABLED) {
    return 'christmas-theme';
  }
  return '';
}

/**
 * Classes sutis aplicadas aos cards/botões somente durante a campanha ativa.
 * Quando desativada, retorna string vazia, preservando 100% os estilos originais.
 */
export function getSeasonalCardClass(slot: SeasonalCardSlot): string {
  if (!CHRISTMAS_THEME_ENABLED) {
    return '';
  }

  switch (slot) {
    case '99food':
      return 'christmas-card-99food';
    case 'instagram':
      return 'christmas-card-instagram';
    case 'maps':
      return 'christmas-card-maps';
    case 'review':
      return 'christmas-card-review';
    case 'location':
      return 'christmas-card-location';
    case 'highlight':
      return 'christmas-highlight-card';
    default:
      return '';
  }
}

export function SeasonalBackgroundEffects() {
  if (CHRISTMAS_THEME_ENABLED) {
    return <ChristmasBackgroundEffects />;
  }
  return null;
}

export function SeasonalLogoDecoration() {
  if (CHRISTMAS_THEME_ENABLED) {
    return <ChristmasLogoDecoration />;
  }
  return null;
}

export function SeasonalCardAccent({ slot }: { slot: ChristmasAccentSlot }) {
  if (CHRISTMAS_THEME_ENABLED) {
    return <ChristmasCardAccent slot={slot} />;
  }
  return null;
}
