const noop = () => {};

const getMessagePromiseWithTimeout = (
    type,
    trigger = () => noop,
    timeoutInMs = 5000,
) => {
    return new Promise((resolve, reject) => {
        let listener = null;
        let timeout = null;

        const cleanup = () => {
            if (listener) {
                window.removeEventListener('message', listener);
            }
            if (timeout) {
                clearTimeout(timeout);
            }
        };

        listener = event => {
            const { data } = event;
            if (data.type === type) {
                cleanup();
                resolve(data);
            }
        };
        window.addEventListener('message', listener);

        timeout = setTimeout(() => {
            cleanup();
            reject(new Error('No message received in time'));
        }, timeoutInMs);

        try {
            trigger();
        } catch (error) {
            cleanup();
            reject(error);
        }
    });
};

const TOKEN_TYPE = 'AUTH_TOKEN';
const GET_AUTH_TOKEN = 'GET_AUTH_TOKEN'
const MAX_RETRIES = 5;

const HOST_URL =   /*param-start-tokenServiceHostUrl*//*param-end-tokenServiceHostUrl*/;
const getTokenService = async () => {
    for (let i = 0; i < MAX_RETRIES; i++) {
        try {
            const { data: { token } } = await getMessagePromiseWithTimeout(
                TOKEN_TYPE,
                () => {
                    window.parent.parent.postMessage(
                        { type: GET_AUTH_TOKEN },
                        HOST_URL,
                    );
                },
            );
            return token;
        } catch (error) {}
    }
    throw new Error('Failed to get token');
};

module.exports = {
    getTokenService,
};
