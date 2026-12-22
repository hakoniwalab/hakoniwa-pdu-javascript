import * as PduUtils from '../pdu_utils.js';
import { FibonacciFeedback } from './pdu_jstype_FibonacciFeedback.js';


/**
 * Deserializes a binary PDU into a FibonacciFeedback object.
 * @param {ArrayBuffer} binary_data
 * @returns { FibonacciFeedback }
 */
export function pduToJs_FibonacciFeedback(binary_data) {
    const js_obj = new FibonacciFeedback();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_FibonacciFeedback(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_FibonacciFeedback(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: partial_sequence, type: int32 (primitive)

    { // varray
        const array_size = view.getInt32(base_off + 0, littleEndian);
        const offset_from_heap = view.getInt32(base_off + 0 + 4, littleEndian);
        const one_elm_size = 4;
        const array_bin = PduUtils.readBinary(binary_data, meta.heap_off + offset_from_heap, one_elm_size * array_size);
        
        if ("int32" === 'string') {
            js_obj.partial_sequence = PduUtils.binToArrayValues("string", array_bin, array_size, one_elm_size);
        } else {
            js_obj.partial_sequence = PduUtils.binToArrayValues("int32", array_bin, array_size);
        }
    }
    
    return js_obj;
}

/**
 * Serializes a FibonacciFeedback object into a binary PDU.
 * @param { FibonacciFeedback } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_FibonacciFeedback(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_FibonacciFeedback(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_FibonacciFeedback(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: partial_sequence, type: int32 (primitive)

    { // varray
        const offset_from_heap = bw_container.heap_allocator.size();
        let data_buffer;
        let array_size;
        if ("int32" === 'string') {
            data_buffer = PduUtils.typesToBin("string", js_obj.partial_sequence, 4);
            array_size = js_obj.partial_sequence.length;
        } else {
            data_buffer = PduUtils.typesToBin("int32", js_obj.partial_sequence);
            array_size = js_obj.partial_sequence.length;
        }
        bw_container.heap_allocator.add(data_buffer);

        const ref_buffer = new ArrayBuffer(8);
        const ref_view = new DataView(ref_buffer);
        ref_view.setInt32(0, array_size, littleEndian);
        ref_view.setInt32(4, offset_from_heap, littleEndian);
        allocator.add(ref_buffer, parent_off + 0);
    }
    
}
