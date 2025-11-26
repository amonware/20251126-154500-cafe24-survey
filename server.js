const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// 설문 결과 저장 (메모리)
let surveyResults = {
  overall: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  easyToUse: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  pricing: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  support: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  recommend: { yes: 0, no: 0, maybe: 0 },
  comments: []
};

// 설문 제출
app.post('/api/survey', (req, res) => {
  const { overall, easyToUse, pricing, support, recommend, comment } = req.body;

  if (overall) surveyResults.overall[overall]++;
  if (easyToUse) surveyResults.easyToUse[easyToUse]++;
  if (pricing) surveyResults.pricing[pricing]++;
  if (support) surveyResults.support[support]++;
  if (recommend) surveyResults.recommend[recommend]++;
  if (comment && comment.trim()) {
    surveyResults.comments.push({
      text: comment,
      date: new Date().toISOString()
    });
  }

  res.json({ success: true, message: '설문이 제출되었습니다.' });
});

// 결과 조회
app.get('/api/results', (req, res) => {
  const totalResponses = Object.values(surveyResults.overall).reduce((a, b) => a + b, 0);
  res.json({
    totalResponses,
    results: surveyResults
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
