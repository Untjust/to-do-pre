let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const STORAGE_KEY = "to-do-tasks";

function loadTasks() {
	const savedTasks = localStorage.getItem(STORAGE_KEY);

	if (savedTasks !== null) {
		try {
			const parsed = JSON.parse(savedTasks);
			if (Array.isArray(parsed)) {
				return parsed;
			}
		} catch (e) {
			console.error("Ошибка чтения задач из localStorage:", e);
		}
	}

	return items;
}

function saveTasks(tasks) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	return Array.from(itemsNamesElements, (element) => element.textContent);
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);

	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		items = getTasksFromDOM();
		saveTasks(items);
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		items = getTasksFromDOM();
		saveTasks(items);
	});

	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");
		items = getTasksFromDOM();
		saveTasks(items);
	});

	return clone;
}

items = loadTasks();

items.forEach((item) => {
	listElement.append(createItem(item));
});

formElement.addEventListener("submit", (evt) => {
	evt.preventDefault();

	const item = inputElement.value.trim();

	if (!item) {
		return;
	}

	listElement.prepend(createItem(item));
	inputElement.value = "";

	items = getTasksFromDOM();
	saveTasks(items);
});
