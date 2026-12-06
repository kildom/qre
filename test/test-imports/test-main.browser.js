import qre from 'qre';

const result = document.querySelector('#result');

try {
    const pattern = qre`@legacy; "OK"`;
    if (!pattern.test('OK')) {
        throw new Error('The generated expression did not match.');
    }

    let caughtQreError = false;
    try {
        qre`@legacy; error`;
    } catch (error) {
        caughtQreError = error instanceof qre.Error;
    }
    if (!caughtQreError) {
        throw new Error('The expected QRE error was not thrown.');
    }

    result.dataset.status = 'passed';
    result.textContent = 'QRE browser test passed';
} catch (error) {
    result.dataset.status = 'failed';
    result.textContent = error instanceof Error ? error.message : String(error);
    throw error;
}
