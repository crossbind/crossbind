import { sheet } from '@crossbind/extension-native-ui/page';

const output = document.querySelector('output');
const dialog = document.querySelector('dialog');
const input = dialog.querySelector('input');
const [cancel, save] = dialog.querySelectorAll('button');

function record(title) {
    output.textContent = title;
    console.log('Saved', title);
}

document.querySelector('button').onclick = async () => {
    if (!process.env.CROSSBIND_PLATFORM) {
        input.value = '';
        dialog.showModal();
        return;
    }
    const result = await sheet.present({
        title: 'New note',
        content: [
            { type: 'input', id: 'title', label: 'Observation', required: true },
            { type: 'button', id: 'save', label: 'Save' },
        ],
    });
    if (result) record(result.values.title);
};

cancel.onclick = () => dialog.close();
save.onclick = () => {
    if (!input.reportValidity()) return;
    record(input.value);
    dialog.close();
};
