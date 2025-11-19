import type { ScraperConfig } from '../types';

export function generateN8nWorkflow(config: ScraperConfig): string {
  const workflow = {
    name: "Reddit Lead Scraper",
    nodes: [
      {
        parameters: {
          rule: {
            interval: [{
              field: "hours",
              hoursInterval: config.scheduleHours
            }]
          }
        },
        name: "Schedule Trigger",
        type: "n8n-nodes-base.scheduleTrigger",
        typeVersion: 1,
        position: [240, 300]
      },
      {
        parameters: {
          resource: "post",
          operation: "search",
          subreddit: config.subreddits,
          keyword: config.keywords.split(',')[0].trim(),
          limit: 100
        },
        name: "Reddit Search",
        type: "n8n-nodes-base.reddit",
        typeVersion: 1,
        position: [440, 300]
      },
      {
        parameters: {
          jsCode: `const maxDays = ${config.daysOld};
const keywords = "${config.keywords}".toLowerCase().split(',').map(k => k.trim());
const cutoff = Date.now() - (maxDays * 24 * 60 * 60 * 1000);

return $input.all().filter(item => {
  const created = item.json.created * 1000;
  if (created < cutoff) return false;
  const text = (item.json.title + ' ' + item.json.selftext).toLowerCase();
  return keywords.some(kw => text.includes(kw));
});`
        },
        name: "Filter Posts",
        type: "n8n-nodes-base.code",
        typeVersion: 2,
        position: [640, 300]
      },
      {
        parameters: {
          operation: "append",
          documentId: { __rl: true, value: "", mode: "list" },
          sheetName: { __rl: true, value: "Sheet1", mode: "list" },
          columns: {
            mappingMode: "defineBelow",
            value: {
              date: "={{ new Date().toLocaleDateString() }}",
              subreddit: "={{ $json.subreddit }}",
              author: "={{ $json.author }}",
              title: "={{ $json.title }}",
              url: "={{ 'https://reddit.com' + $json.permalink }}",
              score: "={{ $json.score }}"
            }
          }
        },
        name: "Save to Google Sheets",
        type: "n8n-nodes-base.googleSheets",
        typeVersion: 4,
        position: [840, 300]
      }
    ],
    connections: {
      "Schedule Trigger": { main: [[{ node: "Reddit Search", type: "main", index: 0 }]] },
      "Reddit Search": { main: [[{ node: "Filter Posts", type: "main", index: 0 }]] },
      "Filter Posts": { main: [[{ node: "Save to Google Sheets", type: "main", index: 0 }]] }
    }
  };
  return JSON.stringify(workflow, null, 2);
}
