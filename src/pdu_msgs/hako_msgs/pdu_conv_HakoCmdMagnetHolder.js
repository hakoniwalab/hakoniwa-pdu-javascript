import * as PduUtils from '../pdu_utils.js';
import { HakoCmdMagnetHolder } from './pdu_jstype_HakoCmdMagnetHolder.js';
import { HakoCmdHeader } from './pdu_jstype_HakoCmdHeader.js';
import { binary_read_recursive_HakoCmdHeader, binary_write_recursive_HakoCmdHeader } from './pdu_conv_HakoCmdHeader.js';


/**
 * Deserializes a binary PDU into a HakoCmdMagnetHolder object.
 * @param {ArrayBuffer} binary_data
 * @returns { HakoCmdMagnetHolder }
 */
export function pduToJs_HakoCmdMagnetHolder(binary_data) {
    const js_obj = new HakoCmdMagnetHolder();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_HakoCmdMagnetHolder(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_HakoCmdMagnetHolder(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: HakoCmdHeader (struct)

    {
        const tmp_obj = new HakoCmdHeader();
        binary_read_recursive_HakoCmdHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: magnet_on, type: bool (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 12, 4);
        js_obj.magnet_on = PduUtils.binToValue("bool", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a HakoCmdMagnetHolder object into a binary PDU.
 * @param { HakoCmdMagnetHolder } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_HakoCmdMagnetHolder(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_HakoCmdMagnetHolder(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 16);
}

export function binary_write_recursive_HakoCmdMagnetHolder(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: HakoCmdHeader (struct)

    {
        binary_write_recursive_HakoCmdHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: magnet_on, type: bool (primitive)

    
    {
        const bin = PduUtils.typeToBin("bool", js_obj.magnet_on, 4);
        allocator.add(bin, parent_off + 12);
    }
    
}
