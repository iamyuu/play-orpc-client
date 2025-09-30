import type { ContractRouterClient } from '@orpc/contract'
import { oc, type } from '@orpc/contract'
import { createORPCClient } from '@orpc/client';
import { OpenAPILink } from '@orpc/openapi-client/fetch';
// import type { JsonifiedClient } from '@orpc/openapi-client'

interface Paginate {
	_page: number;

	/**
	 * @default 10
	 */
	_per_page?: number;
}

interface Todo {
	id: number;
	title: string;
	completed: boolean;
}

const todoContract = {
	all: oc
		.route({ method: 'GET', path: '/todos' })
		.input(type<Paginate>()).output(type<Todo[]>()),

	one: oc
		.route({ method: 'GET', path: '/todos/{id}' })
		.input(type<{ id: number }>())
		.output(type<Todo>()),
}

export const apiContract = {
	todo: todoContract,
}

const link = new OpenAPILink(apiContract, {
	url: 'https://jsonplaceholder.typicode.com',
})

export const apiClient: ContractRouterClient<typeof apiContract> = createORPCClient(link)

// async function main() {
// 	const all = await apiClient.todo.all({ _page: 1, _per_page: 5 })
// 	console.log(`👾 ~ main ~ all:`, all)

// 	const one = await apiClient.todo.one({ id: 1 })
// 	console.log(`👾 ~ main ~ one:`, one)
// }

// main().catch(console.error)
