/** Content for the hero's interactive code window. */

export interface CodeFile {
  name: string;
  /** Status-bar caption describing what the sample just did. */
  status: string;
  /** Pre-highlighted HTML lines, rendered with `[innerHTML]`. */
  lines: string[];
}

const html = (source: string): string[] => source.split('\n');

/** Four tabs: three source/config snippets and one health-check response. */
export const CODE_FILES: readonly CodeFile[] = [
  {
    name: 'TransferController.java',
    status: 'Application started · port 8080 · 1.8 s',
    lines: html(`<span class="a">@RestController</span>
<span class="a">@RequestMapping</span>(<span class="s">"/api/v1/transfers"</span>)
<span class="a">@RequiredArgsConstructor</span>
<span class="k">class</span> <span class="t">TransferController</span> {

  <span class="k">private final</span> <span class="t">TransferService</span> service;

  <span class="a">@PostMapping</span>
  <span class="a">@PreAuthorize</span>(<span class="s">"hasRole('CUSTOMER')"</span>)
  <span class="t">ResponseEntity&lt;TransferDto&gt;</span> create(
      <span class="a">@Valid @RequestBody</span> <span class="t">TransferRequest</span> req,
      <span class="a">@RequestHeader</span>(<span class="s">"Idempotency-Key"</span>) <span class="t">UUID</span> key) {
    <span class="k">return</span> ResponseEntity.status(<span class="t">CREATED</span>)
        .body(service.execute(req, key));
  }
}`),
  },
  {
    name: 'TransferService.java',
    status: 'Transaction committed · event sent to Kafka',
    lines: html(`<span class="a">@Service</span>
<span class="a">@RequiredArgsConstructor</span>
<span class="k">class</span> <span class="t">TransferService</span> {

  <span class="a">@Transactional</span>
  <span class="t">TransferDto</span> execute(<span class="t">TransferRequest</span> req, <span class="t">UUID</span> key) {
    <span class="t">Account</span> from = accounts.lockById(req.from());
    <span class="t">Account</span> to   = accounts.lockById(req.to());

    from.debit(req.amount());   <span class="c">// throws if balance too low</span>
    to.credit(req.amount());

    <span class="t">Transfer</span> t = transfers.save(<span class="t">Transfer</span>.of(req, key));
    events.publish(<span class="k">new</span> <span class="t">TransferCompleted</span>(t.id()));
    <span class="k">return</span> mapper.toDto(t);
  }
}`),
  },
  {
    name: 'application.yml',
    status: 'Config loaded from Spring Cloud Config',
    lines: html(`<span class="t">spring</span>:
  <span class="t">application</span>:
    <span class="t">name</span>: <span class="s">transfer-service</span>
  <span class="t">datasource</span>:
    <span class="t">url</span>: <span class="s">jdbc:postgresql://db:5432/payments</span>
  <span class="t">kafka</span>:
    <span class="t">producer</span>:
      <span class="t">acks</span>: <span class="s">all</span>
      <span class="t">properties.enable.idempotence</span>: <span class="k">true</span>
<span class="t">management</span>:
  <span class="t">endpoints.web.exposure.include</span>: <span class="s">health,prometheus</span>
  <span class="t">tracing.sampling.probability</span>: <span class="a">0.1</span>`),
  },
  {
    name: 'actuator/health',
    status: 'Health: UP · 4 of 4 components',
    lines: html(`<span class="c">// GET /actuator/health · 200 OK · 6 ms</span>
{
  <span class="t">"status"</span>: <span class="s">"UP"</span>,
  <span class="t">"components"</span>: {
    <span class="t">"db"</span>:        { <span class="t">"status"</span>: <span class="s">"UP"</span> },
    <span class="t">"kafka"</span>:     { <span class="t">"status"</span>: <span class="s">"UP"</span> },
    <span class="t">"keycloak"</span>:  { <span class="t">"status"</span>: <span class="s">"UP"</span> },
    <span class="t">"diskSpace"</span>: { <span class="t">"status"</span>: <span class="s">"UP"</span> }
  }
}`),
  },
];
