import { useState } from 'preact/hooks';

// One thing done at a time, with what went wrong or what was done said beside it.
export function useTask() {
    const [state, setState] = useState({});
    const run = async (task) => {
        setState({ isBusy: true });
        try {
            setState({ done: await task() });
        } catch (error) {
            setState({ failure: error.message });
        }
    };
    return { ...state, run };
}

export const Result = ({ task }) => (
    <>
        {task.failure && <p className="failure" role="alert">{task.failure}</p>}
        {task.done && <p role="status">{task.done}</p>}
    </>
);
