import { format } from 'date-fns';
import { utcToZonedTime } from 'date-fns-tz';
import * as cheerio from 'cheerio';
import hljs from 'highlight.js';
import 'highlight.js/styles/hybrid.css';
import { sanitizeRichText } from './richtext-sanitizer';

export const formatDate = (date: string) => {
  const utcDate = new Date(date);
  const jstDate = utcToZonedTime(utcDate, 'Asia/Tokyo');
  return format(jstDate, 'yyyy/MM/dd');
};

export const formatRichText = (richText: string) => {
  // ビルド時にサニタイズ
  const sanitized = sanitizeRichText(richText);
  const $ = cheerio.load(sanitized);
  $('pre code').each((_: number, elm: any) => {
    const lang = $(elm).attr('class');
    const res = lang
      ? hljs.highlight($(elm).text(), { language: lang?.replace(/^language-/, '') || '' })
      : hljs.highlightAuto($(elm).text());
    $(elm).html(res.value);
  });
  return $.html();
};
