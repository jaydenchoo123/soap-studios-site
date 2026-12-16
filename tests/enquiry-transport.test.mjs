import test from 'node:test';
import assert from 'node:assert/strict';
import { submitEnquiry } from '../public/enquiry-transport.js';
const config={submissionEnabled:true,endpoint:'https://example.invalid/form'};
test('review mode never transmits contact information',async()=>{
 const result=await submitEnquiry(new FormData(),{...config,submissionEnabled:false},()=>{throw new Error('Unexpected network request')});
 assert.equal(result.simulated,true);
});
test('all enquiry fields reach the configured endpoint after a successful response',async()=>{
 const data=new FormData();for(const [key,value] of Object.entries({property:'Condominium / Apartment',intent:'Work in phases',investment:'Not sure yet',name:'Preview Test',property_location:'Test property',phone:'+60 00 000 0000',email:''}))data.set(key,value);
 const result=await submitEnquiry(data,config,async(url,options)=>{assert.equal(url,config.endpoint);assert.equal(options.method,'POST');assert.equal(options.body,data);assert.equal(options.headers.Accept,'application/json');assert.ok(options.signal);return {ok:true}});
 assert.equal(result.simulated,false);
});
test('server rejection cannot become a confirmation',async()=>{await assert.rejects(submitEnquiry(new FormData(),config,async()=>({ok:false})),/not accepted/)});
test('network failure cannot become a confirmation',async()=>{await assert.rejects(submitEnquiry(new FormData(),config,async()=>{throw new Error('Offline')}),/Offline/)});
