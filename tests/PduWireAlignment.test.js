import { UInt8 } from '../src/pdu_msgs/std_msgs/pdu_jstype_UInt8.js';
import { jsToPdu_UInt8, pduToJs_UInt8 } from '../src/pdu_msgs/std_msgs/pdu_conv_UInt8.js';
import { UInt8MultiArray } from '../src/pdu_msgs/std_msgs/pdu_jstype_UInt8MultiArray.js';
import {
    jsToPdu_UInt8MultiArray, pduToJs_UInt8MultiArray,
} from '../src/pdu_msgs/std_msgs/pdu_conv_UInt8MultiArray.js';
import { ServiceRequestHeader } from '../src/pdu_msgs/hako_srv_msgs/pdu_jstype_ServiceRequestHeader.js';
import {
    jsToPdu_ServiceRequestHeader, pduToJs_ServiceRequestHeader,
} from '../src/pdu_msgs/hako_srv_msgs/pdu_conv_ServiceRequestHeader.js';

function expectLayout(buffer, heapOffset, totalSize) {
    const view = new DataView(buffer);
    const metadata = Array.from({ length: 6 }, (_, index) =>
        view.getUint32(index * 4, true));
    expect(metadata).toEqual([0x12345678, 1, 24, heapOffset, totalSize, 0]);
    expect(buffer.byteLength).toBe(totalSize);
}

describe('Registry 8-byte PDU alignment', () => {
    test('pads a one-byte fixed field to eight bytes', () => {
        const value = new UInt8();
        value.data = 171;

        const pdu = jsToPdu_UInt8(value);
        expectLayout(pdu, 32, 32);
        expect(new Uint8Array(pdu, 24)).toEqual(
            new Uint8Array([171, 0, 0, 0, 0, 0, 0, 0]));
        expect(pduToJs_UInt8(pdu).data).toBe(value.data);
    });

    test('aligns the 268-byte service request header to 272 bytes', () => {
        const header = new ServiceRequestHeader();
        header.request_id = 0x10203040;
        header.service_name = 'alignment-service';
        header.client_name = 'client';
        header.opcode = 3;
        header.status_poll_interval_msec = 100;

        const pdu = jsToPdu_ServiceRequestHeader(header);
        expectLayout(pdu, 296, 296);
        expect(new Uint8Array(pdu, 292)).toEqual(new Uint8Array(4));
        expect(pduToJs_ServiceRequestHeader(pdu).toDict()).toEqual(header.toDict());
    });

    test.each([
        [[], 48],
        [[17], 56],
        [[1, 2, 3, 4, 5, 6, 7, 8], 56],
        [[1, 2, 3, 4, 5, 6, 7, 8, 9], 64],
    ])('pads the uint8 array %j to a %i-byte PDU', (data, totalSize) => {
        const value = new UInt8MultiArray();
        value.data = data;

        const pdu = jsToPdu_UInt8MultiArray(value);
        expectLayout(pdu, 48, totalSize);
        expect(new Uint8Array(pdu, 44, 4)).toEqual(new Uint8Array(4));
        expect(new Uint8Array(pdu, 48, data.length)).toEqual(new Uint8Array(data));
        expect(new Uint8Array(pdu, 48 + data.length)).toEqual(
            new Uint8Array(totalSize - 48 - data.length));
        expect(Array.from(pduToJs_UInt8MultiArray(pdu).data)).toEqual(data);
    });

    test('reads a legacy packet whose heap directly follows the fixed fields', () => {
        const value = new UInt8MultiArray();
        value.data = [17, 34, 51];
        const aligned = jsToPdu_UInt8MultiArray(value);
        const legacy = new ArrayBuffer(47);
        const bytes = new Uint8Array(legacy);
        bytes.set(new Uint8Array(aligned, 0, 44));
        bytes.set(new Uint8Array(aligned, 48, 3), 44);
        const view = new DataView(legacy);
        view.setUint32(12, 44, true);
        view.setUint32(16, 47, true);

        expect(Array.from(pduToJs_UInt8MultiArray(legacy).data)).toEqual(value.data);
    });
});
