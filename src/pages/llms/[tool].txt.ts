import type { APIRoute, GetStaticPaths } from 'astro';
import browserRef from '../../data/ai-refs/browser.md?raw';
import labRef from '../../data/ai-refs/lab.md?raw';
import astRef from '../../data/ai-refs/ast.md?raw';
import runtimeRef from '../../data/ai-refs/runtime.md?raw';

const AI_REFS: Record<string, string> = {
  browser: browserRef,
  lab: labRef,
  ast: astRef,
  runtime: runtimeRef,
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
