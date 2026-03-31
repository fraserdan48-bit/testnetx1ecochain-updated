import React from 'react';

export default function Home({ html }) {
  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export async function getStaticProps() {
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(process.cwd(), 'index.html');
  let html = '<h1>Index not found</h1>';
  try {
    html = fs.readFileSync(filePath, 'utf8');
    // Inject backend URL script
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://testnetx1ecochain.onrender.com';
    const script = `<script>window.BACKEND_URL = "${backendUrl}";</script>`;
    html = html.replace('</head>', `${script}</head>`);
  } catch (e) {
    console.warn('Could not read index.html:', e && e.message);
  }
  return { props: { html } };
}
