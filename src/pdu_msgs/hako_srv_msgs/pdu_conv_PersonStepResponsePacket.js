import * as PduUtils from '../pdu_utils.js';
import { PersonStepResponsePacket } from './pdu_jstype_PersonStepResponsePacket.js';
import { ServiceResponseHeader } from './pdu_jstype_ServiceResponseHeader.js';
import { binary_read_recursive_ServiceResponseHeader, binary_write_recursive_ServiceResponseHeader } from './pdu_conv_ServiceResponseHeader.js';
import { PersonStepResponse } from './pdu_jstype_PersonStepResponse.js';
import { binary_read_recursive_PersonStepResponse, binary_write_recursive_PersonStepResponse } from './pdu_conv_PersonStepResponse.js';


/**
 * Deserializes a binary PDU into a PersonStepResponsePacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { PersonStepResponsePacket }
 */
export function pduToJs_PersonStepResponsePacket(binary_data) {
    const js_obj = new PersonStepResponsePacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_PersonStepResponsePacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_PersonStepResponsePacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        const tmp_obj = new ServiceResponseHeader();
        binary_read_recursive_ServiceResponseHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: PersonStepResponse (struct)

    {
        const tmp_obj = new PersonStepResponse();
        binary_read_recursive_PersonStepResponse(meta, binary_data, tmp_obj, base_off + 272);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a PersonStepResponsePacket object into a binary PDU.
 * @param { PersonStepResponsePacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_PersonStepResponsePacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_PersonStepResponsePacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 568);
}

export function binary_write_recursive_PersonStepResponsePacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        binary_write_recursive_ServiceResponseHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: PersonStepResponse (struct)

    {
        binary_write_recursive_PersonStepResponse(parent_off + 272, bw_container, allocator, js_obj.body);
    }
    
}
