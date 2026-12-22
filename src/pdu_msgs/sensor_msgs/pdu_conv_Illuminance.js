import * as PduUtils from '../pdu_utils.js';
import { Illuminance } from './pdu_jstype_Illuminance.js';
import { Header } from '../std_msgs/pdu_jstype_Header.js';
import { binary_read_recursive_Header, binary_write_recursive_Header } from '../std_msgs/pdu_conv_Header.js';


/**
 * Deserializes a binary PDU into a Illuminance object.
 * @param {ArrayBuffer} binary_data
 * @returns { Illuminance }
 */
export function pduToJs_Illuminance(binary_data) {
    const js_obj = new Illuminance();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_Illuminance(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_Illuminance(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: std_msgs/Header (struct)

    {
        const tmp_obj = new Header();
        binary_read_recursive_Header(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: illuminance, type: float64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 136, 8);
        js_obj.illuminance = PduUtils.binToValue("float64", bin);
    }
    
    // member: variance, type: float64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 144, 8);
        js_obj.variance = PduUtils.binToValue("float64", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a Illuminance object into a binary PDU.
 * @param { Illuminance } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_Illuminance(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_Illuminance(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 152);
}

export function binary_write_recursive_Illuminance(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: std_msgs/Header (struct)

    {
        binary_write_recursive_Header(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: illuminance, type: float64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("float64", js_obj.illuminance, 8);
        allocator.add(bin, parent_off + 136);
    }
    
    // member: variance, type: float64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("float64", js_obj.variance, 8);
        allocator.add(bin, parent_off + 144);
    }
    
}
