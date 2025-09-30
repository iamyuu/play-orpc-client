import { describe, test, afterEach, mock } from "node:test";
import assert from "node:assert";
import { apiClient } from './main.ts';

describe('todo', () => {
	afterEach(() => {
		mock.reset();
	});

	// test.test('all', async () => {
	// 	mock.method(global, 'fetch', async () => {
	// 		return {
	// 			json: async () => [
	// 				{ id: 1, title: 'todo 1', completed: false },
	// 				{ id: 2, title: 'todo 2', completed: true },
	// 				{ id: 3, title: 'todo 3', completed: false },
	// 				{ id: 4, title: 'todo 4', completed: true },
	// 				{ id: 5, title: 'todo 5', completed: false },
	// 			],
	// 		};
	// 	});

	// 	const all = await apiClient.todo.all({ _page: 1, _per_page: 5 });
	// 	assert.strictEqual(all.length, 5);
	// });

	test.test('one', async () => {
		mock.method(global, 'fetch', async () => {
			return {
				json: async () => ({ id: 1, title: 'todo 1', completed: false }),
			};
		});

		const one = await apiClient.todo.one({ id: 1 });
		assert.strictEqual(one.id, 1);
	});
});
