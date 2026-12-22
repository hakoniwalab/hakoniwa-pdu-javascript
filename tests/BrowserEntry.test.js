import * as browserApi from '../src/browser.js';
import { PduConvertor as DefaultPduConvertor } from '../src/impl/PduConvertor.js';
import { FibonacciActionResponse } from '../src/pdu_msgs/sample_action_msgs/pdu_jstype_FibonacciActionResponse.js';

describe('browser entry', () => {
    it('exports the browser PDU core without Node-only server and RPC APIs', () => {
        expect(browserApi.PduManager).toBeDefined();
        expect(browserApi.PduEncoding).toBeDefined();
        expect(browserApi.WebSocketCommunicationService).toBeDefined();
        expect(browserApi.PduConvertor).toBeDefined();
        expect(browserApi.WebSocketServerCommunicationService).toBeUndefined();
        expect(browserApi.RemotePduServiceClientManager).toBeUndefined();
    });

    it('keeps the bundler-aware convertor isolated from the default API', () => {
        expect(browserApi.PduConvertor).not.toBe(DefaultPduConvertor);
    });

    it('loads and round-trips a generated CDR converter', async () => {
        const config = {
            getChannelInfo: () => ({ type: 'std_msgs/String' }),
        };
        const convertor = new browserApi.PduConvertor('', config, {
            pdu_encoding: browserApi.PduEncoding.CDR,
        });

        const raw = await convertor.convert_json_to_binary('Robot', 'message', {
            data: 'browser converter',
        });
        const restored = await convertor.convert_binary_to_json('Robot', 'message', raw);

        expect(raw).toBeInstanceOf(ArrayBuffer);
        expect(restored.data).toBe('browser converter');
    });

    it('loads the aligned Fibonacci Action response through the browser registry', async () => {
        const config = {
            getChannelInfo: () => ({ type: 'sample_action_msgs/FibonacciActionResponse' }),
        };
        const convertor = new browserApi.PduConvertor('', config);
        const response = new FibonacciActionResponse();
        response.header.goal_id = new Array(16).fill(0);
        response.body.sequence = [0, 1, 1];

        const raw = await convertor.convert_json_to_binary('Robot', 'result', response);
        const view = new DataView(raw);
        expect(view.getUint32(8, true)).toBe(24);
        expect(view.getUint32(12, true)).toBe(56);
        expect(view.getUint32(16, true)).toBe(72);
        expect(raw.byteLength).toBe(72);

        const restored = await convertor.convert_binary_to_json('Robot', 'result', raw);
        expect(Array.from(restored.body.sequence)).toEqual(response.body.sequence);
    });
});
