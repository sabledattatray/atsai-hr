import { NextResponse } from 'next/server';
import { BRAND } from '@atsai/config';

export function GET() {
  const card = {
    $schema: 'https://modelcontextprotocol.io/schemas/server-card/v1.json',
    name: 'atsai-pro-mcp',
    title: 'ATS AI Enterprise HCM & Recruitment',
    version: '1.0.0',
    description: BRAND.description,
    url: `${BRAND.primaryDomain}/mcp`,
    endpoint: `${BRAND.primaryDomain}/mcp`,
    documentationUrl: `${BRAND.primaryDomain}/llms.txt`,
    provider: {
      name: BRAND.legalName,
      url: BRAND.primaryDomain,
      email: BRAND.contactEmail,
    },
    transport: {
      type: 'streamable-http',
      url: `${BRAND.primaryDomain}/mcp`,
    },
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
      prompts: {
        listChanged: false,
      },
    },
    tools: [
      {
        name: 'get_platform_overview',
        description:
          'Get a structured overview of ATS AI modules, enterprise capabilities, and subdomains.',
      },
      {
        name: 'get_contact_details',
        description: 'Retrieve official contact details and legal page URLs for ATS AI.',
      },
      {
        name: 'navigate_atsai_section',
        description: 'Resolve URLs for ATS AI modules and information pages.',
      },
    ],
  };

  return NextResponse.json(card, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
