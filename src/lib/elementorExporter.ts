/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AISection } from '../hooks/useAI';

/**
 * Generates a random 7-character alphanumeric ID compatible with Elementor
 */
const generateId = () => Math.random().toString(36).substring(2, 9);

/**
 * Valid Elementor JSON structure generator (Schema v0.4)
 */
export function exportToElementor(sections: AISection[]) {
  const content = sections.map((section) => {
    // Column elements mapping
    const columns = section.elements.map((el) => ({
      id: generateId(),
      elType: "column",
      isInner: false,
      settings: {
        _column_size: section.type === 'features' ? Math.floor(100 / section.elements.length) : 100,
        _inline_size: null,
      },
      elements: [
        {
          id: generateId(),
          elType: "widget",
          widgetType: "text-editor",
          settings: {
            editor: `<h3>${el.title || ''}</h3><p>${el.description || el.text || ''}</p>`
          }
        }
      ]
    }));

    // Construct Section
    return {
      id: generateId(),
      elType: "section",
      isInner: false,
      settings: {
        background_background: section.type === 'hero' ? 'classic' : '',
        background_color: section.type === 'hero' ? '#1e293b' : '',
        structure: "10", // Single column container for sections
      },
      elements: [
        {
          id: generateId(),
          elType: "column",
          isInner: false,
          settings: { _column_size: 100 },
          elements: [
            // Heading Widget
            {
              id: generateId(),
              elType: "widget",
              widgetType: "heading",
              settings: {
                title: section.title,
                header_size: section.type === 'hero' ? 'h1' : 'h2',
                align: section.type === 'hero' ? 'center' : 'left',
              }
            },
            // Subtitle Heading Widget
            ...(section.subtitle ? [{
              id: generateId(),
              elType: "widget",
              widgetType: "heading",
              settings: {
                title: section.subtitle,
                header_size: 'h4',
                align: section.type === 'hero' ? 'center' : 'left',
              }
            }] : []),
            // Inner Section for Features Grid
            ...(section.type === 'features' ? [{
                id: generateId(),
                elType: "section",
                isInner: true,
                settings: {
                   structure: String(columns.length * 10)
                },
                elements: columns
            }] : columns)
          ]
        }
      ]
    };
  });

  // Final Template format for Import
  const template = {
    version: "0.4",
    title: "AI Generated Template",
    type: "page",
    content: content,
    page_settings: {
      post_title: "AI Generated Layout",
      post_status: "publish",
    }
  };

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(template));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", `elementor-ai-${Date.now()}.json`);
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
}
