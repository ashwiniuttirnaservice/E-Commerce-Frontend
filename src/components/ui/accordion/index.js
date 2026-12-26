/**
 * Compound, context-driven Accordion.
 *
 * Ported from gdp-progessive-web's src/components/accordion.
 *
 * @example
 * import Accordion from '../components/ui/accordion';
 *
 * <Accordion defaultOpenId="shipping">
 *   <Accordion.Item id="shipping">
 *     <Accordion.Header>Shipping & returns</Accordion.Header>
 *     <Accordion.Body>...content...</Accordion.Body>
 *   </Accordion.Item>
 * </Accordion>
 *
 * Named imports work the same way if you prefer them:
 * import { AccordionItem, AccordionHeader, AccordionBody } from '../components/ui/accordion';
 */
import AccordionRoot from './Accordion';
import AccordionItem from './AccordionItem';
import AccordionHeader from './AccordionHeader';
import AccordionBody from './AccordionBody';

AccordionRoot.Item = AccordionItem;
AccordionRoot.Header = AccordionHeader;
AccordionRoot.Body = AccordionBody;

export default AccordionRoot;
export { AccordionItem, AccordionHeader, AccordionBody };
