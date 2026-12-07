// 画像なし（ベイろぐ公開）版の対戦分析：パスワードなしで読める集計用のデータ（プラグインの /public）を使う。ラウンド数は出さない
import analysisHtml from '../tools/bey-analysis/analysis.html?raw';
const w = window as unknown as { __BEY_ANALYSIS?: string; __BEY_AN_PUBLIC?: string };
w.__BEY_ANALYSIS = analysisHtml;
w.__BEY_AN_PUBLIC = 'https://beylog.com/wp-json/beylog-sim/v1/public';
