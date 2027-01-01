import type { APIRoute, GetStaticPaths } from 'astro';
import astRef from '../../data/ai-refs/ast.md?raw';

const AI_REFS: Record<string, string> = {
  ast: astRef,
};

export const getStaticPaths: GetStaticPaths = () => {
  return Object.keys(AI_REFS).map((tool) => ({ params: { tool } }));
};

export const GET: APIRoute = ({ params }) => {
  const tool = params.tool ?? '';
  const body = AI_REFS[tool];
  if (!body) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
