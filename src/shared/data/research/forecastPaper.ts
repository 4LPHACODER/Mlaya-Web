export const paperMeta = {
  title: 'Predictive Accuracy and Computational Cost of Statistical, Machine-Learning and Lightweight Deep-Learning Forecasters for Tourist Arrivals',
  year: 2026,
  status: 'accepted',
  doi: null,
  venue: '5th International Conference on Machine Learning and Data Engineering (ICMLDE 2026) / Procedia Computer Science',
  affiliation: 'College of Information Technology Education, North Eastern Mindanao State University, Tandag City',
  license: 'CC BY-NC-ND 4.0',
  keywords: ['Tourism demand forecasting', 'Small-sample forecasting', 'Rolling-origin evaluation', 'Recurrent neural networks', 'Ridge regression', 'Hybrid forecasting', 'Computational efficiency'],
  pdf: '/research/tourist-arrivals-forecasting-2026.pdf',
} as const

// Enable after authors approve linking their ORCID profiles.
export const authorProfilesApproved = false
export const authors = [
  ['Carl El Cedrick T. Rebosura', '0009-0006-7211-5589', 'Rebosura, C. E. C. T.'],
  ['Sheilla Ann Pacheco', '0000-0002-5632-8772', 'Pacheco, S. A.'],
  ['Elyka M. Almorfe', '0009-0005-7149-4268', 'Almorfe, E. M.'],
  ['Angelica M. Manlino', '0009-0009-0719-9255', 'Manlino, A. M.'],
  ['Nicol Zyrone Galela Campos', '0009-0005-7646-4164', 'Campos, N. Z. G.'],
  ['Benigno Jaranta', '0009-0005-3184-9124', 'Jaranta, B.'],
  ['Bj Son Asis', '0009-0009-0719-9247', 'Asis, B. S.'],
] as const

export const actuals = [6415, 7641, 7710]
const testRows = [
  ['Ridge', 6584, 7085, 7610, 275.2, 340.6, 3.74, .366, 45, 273.4],
  ['Naïve', 6208, 6415, 7641, 500.7, 719, 6.72, .669, 0, 1047.3],
  ['ARIMA', 6208, 6415, 7641, 500.7, 719, 6.72, .669, 0, 1047.3],
  ['RC-ARIMA-Ridge', 6026, 6281, 7802, 613.5, 818.4, 8.35, .817, -22.5, 1240.3],
  ['Seasonal naïve', 5422, 7011, 7957, 623.3, 693.8, 8.98, .814, -24.5, 623.3],
  ['CNN-GRU', 6926, 6806, 7126, 643.2, 658, 8.82, .846, -28.5, 622],
  ['MLP', 6590, 6644, 6914, 655.9, 743.4, 8.7, .866, -31, 682.5],
  ['ETS', 6160, 6337, 7276, 664.4, 807.2, 8.89, .882, -32.7, 1094.8],
  ['LSTM', 6950, 6849, 7027, 670, 678.3, 9.19, .879, -33.8, 641.6],
  ['GRU', 6904, 6760, 7065, 671.6, 690.6, 9.44, .883, -34.1, 662.6],
  ['XGBoost', 6726, 6592, 6715, 784.9, 853.8, 10.49, 1.034, -56.8, 773.1],
  ['Random Forest', 6794, 6456, 6863, 803.9, 869.2, 10.80, 1.060, -60.6, 983.2],
] as const
export const testResults = testRows.map(([model, apr, may, jun, mae, rmse, mape, mase, delta, fixedMae]) =>
  ({ model, apr, may, jun, mae, rmse, mape, mase, delta, fixedMae }))

export const devResults = ([
  ['ETS', 688.2, 555.9, 2.5], ['Naïve', 573.1, 570, 0], ['ARIMA', 573.1, 570, 0],
  ['Ridge', 590.8, 573.4, -0.6], ['Seasonal naïve', null, 667.7, -17.1],
  ['RC-ARIMA-Ridge', 727.1, 764.4, -34.1], ['Random Forest', 805.4, 902, -58.2],
  ['MLP', 876.4, 943.7, -65.6], ['XGBoost', 772.8, 1000.7, -75.6],
  ['CNN-GRU', 800.8, 1072.3, -88.1], ['GRU', 855.6, 1115.8, -95.8], ['LSTM', 880.3, 1176.5, -106.4],
] as const).map(([model, devMae, selectionMae, delta]) => ({ model, devMae, selectionMae, delta }))

export const costResults = ([
  ['Naïve', .0265, .0237, .4, '0 fitted'], ['Seasonal naïve', .0146, .0484, .4, '0 fitted'],
  ['Ridge', 3.6, .665, 1.4, '4 weights'], ['ETS', 7.7, .958, 8.1, '2 coefficients'],
  ['XGBoost', 22.4, 1.15, 122.4, '120 nodes ×3'], ['ARIMA', 7.39, 1.36, 67.1, '1 coefficient'],
  ['RC-ARIMA-Ridge', 92.3, 1.57, 67.9, 'ARIMA + ridge'], ['MLP', 1146, 12.7, 74.1, '73 ×3'],
  ['Random Forest', 160, 13.7, 113.6, '≈300 nodes ×3'], ['LSTM', 2936, 46, 75.7, '121 ×3'],
  ['GRU', 3503, 59.5, 75.5, '109 ×3'], ['CNN-GRU', 3689, 65, 76.2, '137 ×3'],
] as const).map(([model, train, latency, size, complexity]) => ({ model, train, latency, size, complexity }))

export const ablations = ([
  ['ETS', 'Level → linear trend', 688.2, 1154.8, 67.8], ['ETS', 'Level → damped trend', 688.2, 989.3, 43.7],
  ['ARIMA', '(0,0,0) → (0,1,0)', 920.7, 573.1, -37.7], ['ARIMA', '(0,1,0) → (1,1,0)', 573.1, 609.6, 6.4],
  ['ARIMA', '(0,1,0) → (0,1,1)', 573.1, 604.7, 5.5], ['Ridge λ 0.1', 'Add calendar encoding', 839.8, 744.2, -11.4],
  ['Ridge λ 1', 'Add calendar encoding', 840.6, 590.8, -29.7], ['Ridge λ 10', 'Add calendar encoding', 849.1, 705.3, -16.9],
  ['XGBoost', 'Depth 1 → 2', 772.8, 893.8, 15.7], ['MLP', 'Look-back 2 → 3', 907, 876.4, -3.4],
  ['LSTM', 'Look-back 2 → 3', 923, 880.3, -4.6], ['GRU', 'Look-back 2 → 3', 896, 855.6, -4.5],
  ['CNN-GRU', 'Look-back 2 → 3', 840.7, 800.8, -4.8],
] as const).map(([model, change, before, after, delta]) => ({ model, change, before, after, delta }))

export const researchAnswers = [
  ['Do ML and deep learning beat the baselines?', 'Ridge had the lowest test error. The tree ensembles and all four neural networks had higher error than naïve.'],
  ['How stable was model selection?', 'ETS led the selection window and ranked eighth in the test window. Spearman ρ was 0.59.'],
  ['What helped accuracy?', 'Differencing and calendar encoding helped. Trends, greater depth, and residual correction raised error in the reported comparisons.'],
] as const

export const threats = [
  ['High', 'Three test months make rankings preliminary.'],
  ['High', 'Only three common origins were available for model selection.'],
  ['High', 'The record covers one city and one period, with no external predictors.'],
  ['Moderate', 'The study reports point forecasts only.'],
] as const
