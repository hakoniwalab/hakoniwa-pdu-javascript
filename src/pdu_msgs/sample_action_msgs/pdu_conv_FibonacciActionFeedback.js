import * as PduUtils from '../pdu_utils.js';
import { FibonacciActionFeedback } from './pdu_jstype_FibonacciActionFeedback.js';
import { ActionFeedbackHeader } from '../hako_action_msgs/pdu_jstype_ActionFeedbackHeader.js';
import { binary_read_recursive_ActionFeedbackHeader, binary_write_recursive_ActionFeedbackHeader } from '../hako_action_msgs/pdu_conv_ActionFeedbackHeader.js';
import { FibonacciFeedback } from './pdu_jstype_FibonacciFeedback.js';
import { binary_read_recursive_FibonacciFeedback, binary_write_recursive_FibonacciFeedback } from './pdu_conv_FibonacciFeedback.js';


/**
 * Deserializes a binary PDU into a FibonacciActionFeedback object.
 * @param {ArrayBuffer} binary_data
 * @returns { FibonacciActionFeedback }
 */
export function pduToJs_FibonacciActionFeedback(binary_data) {
    const js_obj = new FibonacciActionFeedback();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_FibonacciActionFeedback(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_FibonacciActionFeedback(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: hako_action_msgs/ActionFeedbackHeader (struct)

    {
        const tmp_obj = new ActionFeedbackHeader();
        binary_read_recursive_ActionFeedbackHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: FibonacciFeedback (struct)

    {
        const tmp_obj = new FibonacciFeedback();
        binary_read_recursive_FibonacciFeedback(meta, binary_data, tmp_obj, base_off + 24);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a FibonacciActionFeedback object into a binary PDU.
 * @param { FibonacciActionFeedback } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_FibonacciActionFeedback(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_FibonacciActionFeedback(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 32);
}

export function binary_write_recursive_FibonacciActionFeedback(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: hako_action_msgs/ActionFeedbackHeader (struct)

    {
        binary_write_recursive_ActionFeedbackHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: FibonacciFeedback (struct)

    {
        binary_write_recursive_FibonacciFeedback(parent_off + 24, bw_container, allocator, js_obj.body);
    }
    
}
