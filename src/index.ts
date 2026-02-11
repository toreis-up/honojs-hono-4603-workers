export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === '/ws') {
			if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
				return new Response('Expected websocket upgrade', { status: 426 });
			}

			const pair = new WebSocketPair();
			const [client, server] = Object.values(pair);
			server.accept();

			server.addEventListener('message', (event) => {
				server.send(`hi`);
			});

			server.addEventListener('close', () => {
				server.close(1000, 'Normal Closure');
			});

			return new Response(null, {
				status: 101,
				webSocket: client,
			});
		}

		return new Response('Hello World!');
	},
} satisfies ExportedHandler<Env>;
