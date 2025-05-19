import datetime
import decimal
from typing import List, Optional

from sqlalchemy import (BigInteger,
                        Column,
                        DECIMAL,
                        DateTime,
                        Enum,
                        Float,
                        ForeignKeyConstraint,
                        Index,
                        Integer,
                        String,
                        Table,
                        Text)
from sqlalchemy.dialects.mysql import TINYINT
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class AlembicVersionConfig(Base):
    __tablename__ = 'alembic_version_config'

    version_num: Mapped[str] = mapped_column(String(32), primary_key=True)


class Extensions(Base):
    __tablename__ = 'extensions'
    __table_args__ = (
        Index('context', 'context', 'exten', 'priority', unique=True),
        Index('id', 'id', unique=True)
    )

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True)
    context: Mapped[str] = mapped_column(String(40))
    exten: Mapped[str] = mapped_column(String(40))
    priority: Mapped[int] = mapped_column(Integer)
    app: Mapped[str] = mapped_column(String(40))
    appdata: Mapped[str] = mapped_column(String(256))


class Iaxfriends(Base):
    __tablename__ = 'iaxfriends'
    __table_args__ = (
        Index('iaxfriends_host_port', 'host', 'port'),
        Index('iaxfriends_ipaddr_port', 'ipaddr', 'port'),
        Index('iaxfriends_name', 'name'),
        Index('iaxfriends_name_host', 'name', 'host'),
        Index('iaxfriends_name_ipaddr_port', 'name', 'ipaddr', 'port'),
        Index('name', 'name', unique=True)
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(40))
    type: Mapped[Optional[str]] = mapped_column(Enum('friend', 'user', 'peer'))
    username: Mapped[Optional[str]] = mapped_column(String(40))
    mailbox: Mapped[Optional[str]] = mapped_column(String(40))
    secret: Mapped[Optional[str]] = mapped_column(String(40))
    dbsecret: Mapped[Optional[str]] = mapped_column(String(40))
    context: Mapped[Optional[str]] = mapped_column(String(40))
    regcontext: Mapped[Optional[str]] = mapped_column(String(40))
    host: Mapped[Optional[str]] = mapped_column(String(40))
    ipaddr: Mapped[Optional[str]] = mapped_column(String(40))
    port: Mapped[Optional[int]] = mapped_column(Integer)
    defaultip: Mapped[Optional[str]] = mapped_column(String(20))
    sourceaddress: Mapped[Optional[str]] = mapped_column(String(20))
    mask: Mapped[Optional[str]] = mapped_column(String(20))
    regexten: Mapped[Optional[str]] = mapped_column(String(40))
    regseconds: Mapped[Optional[int]] = mapped_column(Integer)
    accountcode: Mapped[Optional[str]] = mapped_column(String(80))
    mohinterpret: Mapped[Optional[str]] = mapped_column(String(20))
    mohsuggest: Mapped[Optional[str]] = mapped_column(String(20))
    inkeys: Mapped[Optional[str]] = mapped_column(String(40))
    outkeys: Mapped[Optional[str]] = mapped_column(String(40))
    language: Mapped[Optional[str]] = mapped_column(String(10))
    callerid: Mapped[Optional[str]] = mapped_column(String(100))
    cid_number: Mapped[Optional[str]] = mapped_column(String(40))
    sendani: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    fullname: Mapped[Optional[str]] = mapped_column(String(40))
    trunk: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    auth: Mapped[Optional[str]] = mapped_column(String(20))
    maxauthreq: Mapped[Optional[int]] = mapped_column(Integer)
    requirecalltoken: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no', 'auto'))
    encryption: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no', 'aes128'))
    transfer: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no', 'mediaonly'))
    jitterbuffer: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    forcejitterbuffer: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    disallow: Mapped[Optional[str]] = mapped_column(String(200))
    allow: Mapped[Optional[str]] = mapped_column(String(200))
    codecpriority: Mapped[Optional[str]] = mapped_column(String(40))
    qualify: Mapped[Optional[str]] = mapped_column(String(10))
    qualifysmoothing: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    qualifyfreqok: Mapped[Optional[str]] = mapped_column(String(10))
    qualifyfreqnotok: Mapped[Optional[str]] = mapped_column(String(10))
    timezone: Mapped[Optional[str]] = mapped_column(String(20))
    adsi: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    amaflags: Mapped[Optional[str]] = mapped_column(String(20))
    setvar: Mapped[Optional[str]] = mapped_column(String(200))


class Meetme(Base):
    __tablename__ = 'meetme'
    __table_args__ = (
        Index('meetme_confno_start_end', 'confno', 'starttime', 'endtime'),
    )

    bookid: Mapped[int] = mapped_column(Integer, primary_key=True)
    confno: Mapped[str] = mapped_column(String(80))
    members: Mapped[int] = mapped_column(Integer)
    starttime: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime)
    endtime: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime)
    pin: Mapped[Optional[str]] = mapped_column(String(20))
    adminpin: Mapped[Optional[str]] = mapped_column(String(20))
    opts: Mapped[Optional[str]] = mapped_column(String(20))
    adminopts: Mapped[Optional[str]] = mapped_column(String(20))
    recordingfilename: Mapped[Optional[str]] = mapped_column(String(80))
    recordingformat: Mapped[Optional[str]] = mapped_column(String(10))
    maxusers: Mapped[Optional[int]] = mapped_column(Integer)


class Musiconhold(Base):
    __tablename__ = 'musiconhold'

    name: Mapped[str] = mapped_column(String(80), primary_key=True)
    mode: Mapped[Optional[str]] = mapped_column(Enum('custom', 'files', 'mp3nb', 'quietmp3nb', 'quietmp3', 'playlist'))
    directory: Mapped[Optional[str]] = mapped_column(String(255))
    application: Mapped[Optional[str]] = mapped_column(String(255))
    digit: Mapped[Optional[str]] = mapped_column(String(1))
    sort: Mapped[Optional[str]] = mapped_column(String(10))
    format: Mapped[Optional[str]] = mapped_column(String(10))
    stamp: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime)
    loop_last: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))

    musiconhold_entry: Mapped[List['MusiconholdEntry']] = relationship('MusiconholdEntry', back_populates='musiconhold')


class Aors(Base):
    __tablename__ = 'ps_aors'

    __table_args__ = (
        Index('id', 'id', unique=True),
        Index('ps_aors_id', 'id'),
        Index('ps_aors_qualifyfreq_contact', 'qualify_frequency', 'contact')
    )

    id: Mapped[str] = mapped_column(String(255), primary_key=True, nullable=False)
    contact: Mapped[Optional[str]] = mapped_column(String(255))
    default_expiration: Mapped[Optional[int]]
    mailboxes: Mapped[Optional[str]] = mapped_column(String(80))
    max_contacts: Mapped[Optional[int]]
    minimum_expiration: Mapped[Optional[int]]
    remove_existing = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    qualify_frequency: Mapped[Optional[int]]
    authenticate_qualify = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    maximum_expiration: Mapped[Optional[int]]
    outbound_proxy: Mapped[Optional[str]] = mapped_column(String(255))
    support_path = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    qualify_timeout: Mapped[Optional[float]]
    voicemail_extension: Mapped[str] = mapped_column(String(40))
    remove_unavailable = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    qualify_2xx_only = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))


class Auths(Base):
    __tablename__ = 'ps_auths'

    __table_args__ = (
        Index('id', 'id', unique=True),
        Index('ps_auths_id', 'id')
    )

    id: Mapped[str] = mapped_column(String(255), primary_key=True, nullable=False)
    auth_type = mapped_column(Enum('md5', 'userpass', 'google_oauth'))
    nonce_lifetime: Mapped[Optional[int]]
    md5_cred: Mapped[Optional[str]] = mapped_column(String(40))
    password: Mapped[Optional[str]] = mapped_column(String(80))
    realm: Mapped[Optional[str]] = mapped_column(String(255))
    username: Mapped[Optional[str]] = mapped_column(String(40))
    refresh_token: Mapped[Optional[str]] = mapped_column(String(255))
    oauth_clientid: Mapped[Optional[str]] = mapped_column(String(255))
    oauth_secret: Mapped[Optional[str]] = mapped_column(String(255))
    password_digest: Mapped[Optional[str]] = mapped_column(String(1024))
    supported_algorithms_uas: Mapped[Optional[str]] = mapped_column(String(1024))
    supported_algorithms_uac: Mapped[Optional[str]] = mapped_column(String(1024))


t_ps_asterisk_publications = Table(
    'ps_asterisk_publications', Base.metadata,
    Column('id', String(40), nullable=False),
    Column('devicestate_publish', String(40)),
    Column('mailboxstate_publish', String(40)),
    Column('device_state', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('device_state_filter', String(256)),
    Column('mailbox_state', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('mailbox_state_filter', String(256)),
    Index('id', 'id', unique=True),
    Index('ps_asterisk_publications_id', 'id')
)

t_ps_contacts = Table(
    'ps_contacts', Base.metadata,
    Column('id', String(255)),
    Column('uri', String(511)),
    Column('expiration_time', BigInteger),
    Column('qualify_frequency', Integer),
    Column('outbound_proxy', String(255)),
    Column('path', Text),
    Column('user_agent', String(255)),
    Column('qualify_timeout', Float),
    Column('reg_server', String(255)),
    Column('authenticate_qualify', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('via_addr', String(40)),
    Column('via_port', Integer),
    Column('call_id', String(255)),
    Column('endpoint', String(255)),
    Column('prune_on_boot', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('qualify_2xx_only', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Index('id', 'id', unique=True),
    Index('ps_contacts_id', 'id'),
    Index('ps_contacts_qualifyfreq_exp', 'qualify_frequency', 'expiration_time'),
    Index('ps_contacts_uq', 'id', 'reg_server', unique=True)
)

t_ps_domain_aliases = Table(
    'ps_domain_aliases', Base.metadata,
    Column('id', String(255), nullable=False),
    Column('domain', String(255)),
    Index('id', 'id', unique=True),
    Index('ps_domain_aliases_id', 'id')
)

t_ps_endpoint_id_ips = Table(
    'ps_endpoint_id_ips', Base.metadata,
    Column('id', String(255), nullable=False),
    Column('endpoint', String(255)),
    Column('match', String(80)),
    Column('srv_lookups', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('match_header', String(255)),
    Column('match_request_uri', String(255)),
    Index('id', 'id', unique=True),
    Index('ps_endpoint_id_ips_id', 'id')
)


class Endpoints(Base):
    __tablename__ = 'ps_endpoints'

    id: Mapped[str] = mapped_column(String(255), primary_key=True, nullable=False)
    transport: Mapped[Optional[str]] = mapped_column(String(40))
    aors: Mapped[Optional[str]] = mapped_column(String(2048))
    auth: Mapped[Optional[str]] = mapped_column(String(255))
    context: Mapped[Optional[str]] = mapped_column(String(40))
    disallow: Mapped[Optional[str]] = mapped_column(String(200))
    allow: Mapped[Optional[str]] = mapped_column(String(200))
    direct_media = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    connected_line_method = mapped_column(Enum('invite', 'reinvite', 'update'))
    direct_media_method = mapped_column(Enum('invite', 'reinvite', 'update'))
    direct_media_glare_mitigation = mapped_column(Enum('none', 'outgoing', 'incoming'))
    disable_direct_media_on_nat = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    dtmf_mode = mapped_column(Enum('rfc4733', 'inband', 'info', 'auto', 'auto_info'))
    external_media_address: Mapped[Optional[str]] = mapped_column(String(40))
    force_rport = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    ice_support = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    identify_by: Mapped[Optional[str]] = mapped_column(String(80))
    mailboxes: Mapped[Optional[str]] = mapped_column(String(40))
    moh_suggest: Mapped[Optional[str]] = mapped_column(String(40))
    outbound_auth: Mapped[Optional[str]] = mapped_column(String(255))
    outbound_proxy: Mapped[Optional[str]] = mapped_column(String(255))
    rewrite_contact = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    rtp_ipv6 = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    rtp_symmetric = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    send_diversion = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    send_pai = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    send_rpid = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    timers_min_se: Mapped[Optional[int]] = mapped_column(Integer)
    timers = mapped_column(Enum('forced', 'no', 'required', 'yes'))
    timers_sess_expires: Mapped[Optional[int]] = mapped_column(Integer)
    callerid: Mapped[Optional[str]] = mapped_column(String(40))
    callerid_privacy = mapped_column(
        Enum('allowed_not_screened', 'allowed_passed_screened', 'allowed_failed_screened', 'allowed',
             'prohib_not_screened', 'prohib_passed_screened', 'prohib_failed_screened', 'prohib', 'unavailable'))
    callerid_tag: Mapped[Optional[str]] = mapped_column(String(40))
    rel_100 = mapped_column(Enum('no', 'required', 'peer_supported', 'yes'), name='100rel')
    aggregate_mwi = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    trust_id_inbound = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    trust_id_outbound = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    use_ptime = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    use_avpf = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    media_encryption = mapped_column(Enum('no', 'sdes', 'dtls'))
    inband_progress = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    call_group: Mapped[Optional[str]] = mapped_column(String(40))
    pickup_group: Mapped[Optional[str]] = mapped_column(String(40))
    named_call_group: Mapped[Optional[str]] = mapped_column(String(40))
    named_pickup_group: Mapped[Optional[str]] = mapped_column(String(40))
    device_state_busy_at: Mapped[Optional[int]] = mapped_column(Integer)
    fax_detect = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    t38_udptl = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    t38_udptl_ec = mapped_column(Enum('none', 'fec', 'redundancy'))
    t38_udptl_maxdatagram: Mapped[Optional[int]] = mapped_column(Integer)
    t38_udptl_nat = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    t38_udptl_ipv6 = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    tone_zone: Mapped[Optional[str]] = mapped_column(String(40))
    language: Mapped[Optional[str]] = mapped_column(String(40))
    one_touch_recording = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    record_on_feature: Mapped[Optional[str]] = mapped_column(String(40))
    record_off_feature: Mapped[Optional[str]] = mapped_column(String(40))
    rtp_engine: Mapped[Optional[str]] = mapped_column(String(40))
    allow_transfer = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    allow_subscribe = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    sdp_owner: Mapped[Optional[str]] = mapped_column(String(40))
    sdp_session: Mapped[Optional[str]] = mapped_column(String(40))
    tos_audio: Mapped[Optional[str]] = mapped_column(String(10))
    tos_video: Mapped[Optional[str]] = mapped_column(String(10))
    sub_min_expiry: Mapped[Optional[int]] = mapped_column(Integer)
    from_domain: Mapped[Optional[str]] = mapped_column(String(40))
    from_user: Mapped[Optional[str]] = mapped_column(String(40))
    mwi_from_user: Mapped[Optional[str]] = mapped_column(String(40))
    dtls_verify: Mapped[Optional[str]] = mapped_column(String(40))
    dtls_rekey: Mapped[Optional[str]] = mapped_column(String(40))
    dtls_cert_file: Mapped[Optional[str]] = mapped_column(String(200))
    dtls_private_key: Mapped[Optional[str]] = mapped_column(String(200))
    dtls_cipher: Mapped[Optional[str]] = mapped_column(String(200))
    dtls_ca_file: Mapped[Optional[str]] = mapped_column(String(200))
    dtls_ca_path: Mapped[Optional[str]] = mapped_column(String(200))
    dtls_setup = mapped_column(Enum('active', 'passive', 'actpass'))
    srtp_tag_32 = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    media_address: Mapped[Optional[str]] = mapped_column(String(40))
    redirect_method = mapped_column(Enum('user', 'uri_core', 'uri_pjsip'))
    set_var: Mapped[Optional[str]] = mapped_column(Text)
    cos_audio: Mapped[Optional[int]] = mapped_column(Integer)
    cos_video: Mapped[Optional[int]] = mapped_column(Integer)
    message_context: Mapped[Optional[str]] = mapped_column(String(40))
    force_avp = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    media_use_received_transport = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    accountcode: Mapped[Optional[str]] = mapped_column(String(80))
    user_eq_phone = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    moh_passthrough = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    media_encryption_optimistic = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    rpid_immediate = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    g726_non_standard = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    rtp_keepalive: Mapped[Optional[int]] = mapped_column(Integer)
    rtp_timeout: Mapped[Optional[int]] = mapped_column(Integer)
    rtp_timeout_hold: Mapped[Optional[int]] = mapped_column(Integer)
    bind_rtp_to_media_address = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    voicemail_extension: Mapped[Optional[str]] = mapped_column(String(40))
    mwi_subscribe_replaces_unsolicited = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    deny: Mapped[Optional[str]] = mapped_column(String(95))
    permit: Mapped[Optional[str]] = mapped_column(String(95))
    acl: Mapped[Optional[str]] = mapped_column(String(40))
    contact_deny: Mapped[Optional[str]] = mapped_column(String(95))
    contact_permit: Mapped[Optional[str]] = mapped_column(String(95))
    contact_acl: Mapped[Optional[str]] = mapped_column(String(40))
    subscribe_context: Mapped[Optional[str]] = mapped_column(String(40))
    fax_detect_timeout: Mapped[Optional[int]] = mapped_column(Integer)
    contact_user: Mapped[Optional[str]] = mapped_column(String(80))
    preferred_codec_only = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    asymmetric_rtp_codec = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    rtcp_mux = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    allow_overlap = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    refer_blind_progress = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    notify_early_inuse_ringing = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    max_audio_streams: Mapped[Optional[int]] = mapped_column(Integer)
    max_video_streams: Mapped[Optional[int]] = mapped_column(Integer)
    webrtc = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    dtls_fingerprint = mapped_column(Enum('SHA-1', 'SHA-256'))
    incoming_mwi_mailbox = mapped_column(String(40))
    bundle = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    dtls_auto_generate_cert = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    follow_early_media_fork = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    accept_multiple_sdp_answers = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    suppress_q850_reason_headers = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    trust_connected_line = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    send_connected_line = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    ignore_183_without_sdp = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    codec_prefs_incoming_offer: Mapped[Optional[str]] = mapped_column(String(128))
    codec_prefs_outgoing_offer: Mapped[Optional[str]] = mapped_column(String(128))
    codec_prefs_incoming_answer: Mapped[Optional[str]] = mapped_column(String(128))
    codec_prefs_outgoing_answer: Mapped[Optional[str]] = mapped_column(String(128))
    stir_shaken = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    send_history_info = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    allow_unauthenticated_options = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    t38_bind_udptl_to_media_address = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    geoloc_incoming_call_profile: Mapped[Optional[str]] = mapped_column(String(80))
    geoloc_outgoing_call_profile: Mapped[Optional[str]] = mapped_column(String(80))
    incoming_call_offer_pref = mapped_column(Enum('local', 'local_first', 'remote', 'remote_first'))
    outgoing_call_offer_pref = mapped_column(
        Enum('local', 'local_merge', 'local_first', 'remote', 'remote_merge', 'remote_first'))
    stir_shaken_profile: Mapped[Optional[str]] = mapped_column(String(80))
    security_negotiation = mapped_column(Enum('no', 'mediasec'))
    security_mechanisms: Mapped[Optional[str]] = mapped_column(String(512))
    send_aoc = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    overlap_context: Mapped[Optional[str]] = mapped_column(String(80))
    tenantid: Mapped[Optional[str]] = mapped_column(String(80))
    suppress_moh_on_sendonly = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))

    __table_args__ = (
        Index('id', 'id', unique=True),
        Index('ps_endpoints_id', 'id')
    )


t_ps_globals = Table(
    'ps_globals', Base.metadata,
    Column('id', String(40), nullable=False),
    Column('max_forwards', Integer),
    Column('user_agent', String(255)),
    Column('default_outbound_endpoint', String(40)),
    Column('debug', String(40)),
    Column('endpoint_identifier_order', String(40)),
    Column('max_initial_qualify_time', Integer),
    Column('default_from_user', String(80)),
    Column('keep_alive_interval', Integer),
    Column('regcontext', String(80)),
    Column('contact_expiration_check_interval', Integer),
    Column('default_voicemail_extension', String(40)),
    Column('disable_multi_domain', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('unidentified_request_count', Integer),
    Column('unidentified_request_period', Integer),
    Column('unidentified_request_prune_interval', Integer),
    Column('default_realm', String(40)),
    Column('mwi_tps_queue_high', Integer),
    Column('mwi_tps_queue_low', Integer),
    Column('mwi_disable_initial_unsolicited', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('ignore_uri_user_options', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('use_callerid_contact', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('send_contact_status_on_update_registration', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('taskprocessor_overload_trigger', Enum('none', 'global', 'pjsip_only')),
    Column('norefersub', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('allow_sending_180_after_183', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('all_codecs_on_empty_reinvite', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('default_auth_algorithms_uas', String(1024)),
    Column('default_auth_algorithms_uac', String(1024)),
    Index('id', 'id', unique=True),
    Index('ps_globals_id', 'id')
)

t_ps_inbound_publications = Table(
    'ps_inbound_publications', Base.metadata,
    Column('id', String(255), nullable=False),
    Column('endpoint', String(255)),
    Column('event_asterisk-devicestate', String(40)),
    Column('event_asterisk-mwi', String(40)),
    Index('id', 'id', unique=True),
    Index('ps_inbound_publications_id', 'id')
)

t_ps_outbound_publishes = Table(
    'ps_outbound_publishes', Base.metadata,
    Column('id', String(255), nullable=False),
    Column('expiration', Integer),
    Column('outbound_auth', String(255)),
    Column('outbound_proxy', String(256)),
    Column('server_uri', String(256)),
    Column('from_uri', String(256)),
    Column('to_uri', String(256)),
    Column('event', String(40)),
    Column('max_auth_attempts', Integer),
    Column('transport', String(40)),
    Column('multi_user', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('@body', String(40)),
    Column('@context', String(256)),
    Column('@exten', String(256)),
    Index('id', 'id', unique=True),
    Index('ps_outbound_publishes_id', 'id')
)

t_ps_registrations = Table(
    'ps_registrations', Base.metadata,
    Column('id', String(255), nullable=False),
    Column('auth_rejection_permanent', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('client_uri', String(255)),
    Column('contact_user', String(40)),
    Column('expiration', Integer),
    Column('max_retries', Integer),
    Column('outbound_auth', String(255)),
    Column('outbound_proxy', String(255)),
    Column('retry_interval', Integer),
    Column('forbidden_retry_interval', Integer),
    Column('server_uri', String(255)),
    Column('transport', String(40)),
    Column('support_path', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('fatal_retry_interval', Integer),
    Column('line', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('endpoint', String(255)),
    Column('support_outbound', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('contact_header_params', String(255)),
    Column('max_random_initial_delay', Integer),
    Column('security_negotiation', Enum('no', 'mediasec')),
    Column('security_mechanisms', String(512)),
    Column('user_agent', String(255)),
    Index('id', 'id', unique=True),
    Index('ps_registrations_id', 'id')
)

t_ps_resource_list = Table(
    'ps_resource_list', Base.metadata,
    Column('id', String(40), nullable=False),
    Column('list_item', String(2048)),
    Column('event', String(40)),
    Column('full_state', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('notification_batch_interval', Integer),
    Column('resource_display_name', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Index('id', 'id', unique=True),
    Index('ps_resource_list_id', 'id')
)

t_ps_subscription_persistence = Table(
    'ps_subscription_persistence', Base.metadata,
    Column('id', String(40), nullable=False),
    Column('packet', String(2048)),
    Column('src_name', String(128)),
    Column('src_port', Integer),
    Column('transport_key', String(64)),
    Column('local_name', String(128)),
    Column('local_port', Integer),
    Column('cseq', Integer),
    Column('tag', String(128)),
    Column('endpoint', String(40)),
    Column('expires', Integer),
    Column('contact_uri', String(256)),
    Column('prune_on_boot', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('generator_data', Text),
    Index('id', 'id', unique=True),
    Index('ps_subscription_persistence_id', 'id')
)

t_ps_systems = Table(
    'ps_systems', Base.metadata,
    Column('id', String(40), nullable=False),
    Column('timer_t1', Integer),
    Column('timer_b', Integer),
    Column('compact_headers', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('threadpool_initial_size', Integer),
    Column('threadpool_auto_increment', Integer),
    Column('threadpool_idle_timeout', Integer),
    Column('threadpool_max_size', Integer),
    Column('disable_tcp_switch', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('follow_early_media_fork', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('accept_multiple_sdp_answers', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('disable_rport', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Index('id', 'id', unique=True),
    Index('ps_systems_id', 'id')
)

t_ps_transports = Table(
    'ps_transports', Base.metadata,
    Column('id', String(40), nullable=False),
    Column('async_operations', Integer),
    Column('bind', String(40)),
    Column('ca_list_file', String(200)),
    Column('cert_file', String(200)),
    Column('cipher', String(200)),
    Column('domain', String(40)),
    Column('external_media_address', String(40)),
    Column('external_signaling_address', String(40)),
    Column('external_signaling_port', Integer),
    Column('method',
           Enum('default', 'unspecified', 'tlsv1', 'tlsv1_1', 'tlsv1_2', 'tlsv1_3', 'sslv2', 'sslv23', 'sslv3')),
    Column('local_net', String(40)),
    Column('password', String(40)),
    Column('priv_key_file', String(200)),
    Column('protocol', Enum('udp', 'tcp', 'tls', 'ws', 'wss', 'flow')),
    Column('require_client_cert', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('verify_client', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('verify_server', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('tos', String(10)),
    Column('cos', Integer),
    Column('allow_reload', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('symmetric_transport', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('allow_wildcard_certs', Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes')),
    Column('tcp_keepalive_enable', TINYINT(1)),
    Column('tcp_keepalive_idle_time', Integer),
    Column('tcp_keepalive_interval_time', Integer),
    Column('tcp_keepalive_probe_count', Integer),
    Index('id', 'id', unique=True),
    Index('ps_transports_id', 'id')
)


class QueueMembers(Base):
    __tablename__ = 'queue_members'
    __table_args__ = (
        Index('uniqueid', 'uniqueid', unique=True),
    )

    queue_name: Mapped[str] = mapped_column(String(80), primary_key=True)
    interface: Mapped[str] = mapped_column(String(80), primary_key=True)
    uniqueid: Mapped[int] = mapped_column(Integer)
    membername: Mapped[Optional[str]] = mapped_column(String(80))
    state_interface: Mapped[Optional[str]] = mapped_column(String(80))
    penalty: Mapped[Optional[int]] = mapped_column(Integer)
    paused: Mapped[Optional[int]] = mapped_column(Integer)
    wrapuptime: Mapped[Optional[int]] = mapped_column(Integer)
    ringinuse: Mapped[Optional[str]] = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))
    reason_paused: Mapped[Optional[str]] = mapped_column(String(80))


t_queue_rules = Table(
    'queue_rules', Base.metadata,
    Column('rule_name', String(80), nullable=False),
    Column('time', String(32), nullable=False),
    Column('min_penalty', String(32), nullable=False),
    Column('max_penalty', String(32), nullable=False)
)


class Queues(Base):
    __tablename__ = 'queues'

    name: Mapped[str] = mapped_column(String(128), primary_key=True)
    musiconhold: Mapped[Optional[str]] = mapped_column(String(128))
    announce: Mapped[Optional[str]] = mapped_column(String(128))
    context: Mapped[Optional[str]] = mapped_column(String(128))
    timeout: Mapped[Optional[int]] = mapped_column(Integer)
    ringinuse: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    setinterfacevar: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    setqueuevar: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    setqueueentryvar: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    monitor_format: Mapped[Optional[str]] = mapped_column(String(8))
    membermacro: Mapped[Optional[str]] = mapped_column(String(512))
    membergosub: Mapped[Optional[str]] = mapped_column(String(512))
    queue_youarenext: Mapped[Optional[str]] = mapped_column(String(128))
    queue_thereare: Mapped[Optional[str]] = mapped_column(String(128))
    queue_callswaiting: Mapped[Optional[str]] = mapped_column(String(128))
    queue_quantity1: Mapped[Optional[str]] = mapped_column(String(128))
    queue_quantity2: Mapped[Optional[str]] = mapped_column(String(128))
    queue_holdtime: Mapped[Optional[str]] = mapped_column(String(128))
    queue_minutes: Mapped[Optional[str]] = mapped_column(String(128))
    queue_minute: Mapped[Optional[str]] = mapped_column(String(128))
    queue_seconds: Mapped[Optional[str]] = mapped_column(String(128))
    queue_thankyou: Mapped[Optional[str]] = mapped_column(String(128))
    queue_callerannounce: Mapped[Optional[str]] = mapped_column(String(128))
    queue_reporthold: Mapped[Optional[str]] = mapped_column(String(128))
    announce_frequency: Mapped[Optional[int]] = mapped_column(Integer)
    announce_to_first_user: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    min_announce_frequency: Mapped[Optional[int]] = mapped_column(Integer)
    announce_round_seconds: Mapped[Optional[int]] = mapped_column(Integer)
    announce_holdtime: Mapped[Optional[str]] = mapped_column(String(128))
    announce_position: Mapped[Optional[str]] = mapped_column(String(128))
    announce_position_limit: Mapped[Optional[int]] = mapped_column(Integer)
    periodic_announce: Mapped[Optional[str]] = mapped_column(String(50))
    periodic_announce_frequency: Mapped[Optional[int]] = mapped_column(Integer)
    relative_periodic_announce: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    random_periodic_announce: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    retry: Mapped[Optional[int]] = mapped_column(Integer)
    wrapuptime: Mapped[Optional[int]] = mapped_column(Integer)
    penaltymemberslimit: Mapped[Optional[int]] = mapped_column(Integer)
    autofill: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    monitor_type: Mapped[Optional[str]] = mapped_column(String(128))
    autopause: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no', 'all'))
    autopausedelay: Mapped[Optional[int]] = mapped_column(Integer)
    autopausebusy: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    autopauseunavail: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    maxlen: Mapped[Optional[int]] = mapped_column(Integer)
    servicelevel: Mapped[Optional[int]] = mapped_column(Integer)
    strategy: Mapped[Optional[str]] = mapped_column(
        Enum('ringall', 'leastrecent', 'fewestcalls', 'random', 'rrmemory', 'linear', 'wrandom', 'rrordered'))
    joinempty: Mapped[Optional[str]] = mapped_column(String(128))
    leavewhenempty: Mapped[Optional[str]] = mapped_column(String(128))
    reportholdtime: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    memberdelay: Mapped[Optional[int]] = mapped_column(Integer)
    weight: Mapped[Optional[int]] = mapped_column(Integer)
    timeoutrestart: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    defaultrule: Mapped[Optional[str]] = mapped_column(String(128))
    timeoutpriority: Mapped[Optional[str]] = mapped_column(String(128))
    log_restricted_caller_id: Mapped[Optional[str]] = mapped_column(
        Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))


class Sippeers(Base):
    __tablename__ = 'sippeers'
    __table_args__ = (
        Index('name', 'name', unique=True),
        Index('sippeers_host_port', 'host', 'port'),
        Index('sippeers_ipaddr_port', 'ipaddr', 'port'),
        Index('sippeers_name', 'name'),
        Index('sippeers_name_host', 'name', 'host')
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(40))
    ipaddr: Mapped[Optional[str]] = mapped_column(String(45))
    port: Mapped[Optional[int]] = mapped_column(Integer)
    regseconds: Mapped[Optional[int]] = mapped_column(Integer)
    defaultuser: Mapped[Optional[str]] = mapped_column(String(40))
    fullcontact: Mapped[Optional[str]] = mapped_column(String(80))
    regserver: Mapped[Optional[str]] = mapped_column(String(20))
    useragent: Mapped[Optional[str]] = mapped_column(String(255))
    lastms: Mapped[Optional[int]] = mapped_column(Integer)
    host: Mapped[Optional[str]] = mapped_column(String(40))
    type: Mapped[Optional[str]] = mapped_column(Enum('friend', 'user', 'peer'))
    context: Mapped[Optional[str]] = mapped_column(String(40))
    permit: Mapped[Optional[str]] = mapped_column(String(95))
    deny: Mapped[Optional[str]] = mapped_column(String(95))
    secret: Mapped[Optional[str]] = mapped_column(String(40))
    md5secret: Mapped[Optional[str]] = mapped_column(String(40))
    remotesecret: Mapped[Optional[str]] = mapped_column(String(40))
    transport: Mapped[Optional[str]] = mapped_column(Enum('udp', 'tcp', 'tls', 'ws', 'wss', 'udp,tcp', 'tcp,udp'))
    dtmfmode: Mapped[Optional[str]] = mapped_column(Enum('rfc2833', 'info', 'shortinfo', 'inband', 'auto'))
    directmedia: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no', 'nonat', 'update', 'outgoing'))
    nat: Mapped[Optional[str]] = mapped_column(String(29))
    callgroup: Mapped[Optional[str]] = mapped_column(String(40))
    pickupgroup: Mapped[Optional[str]] = mapped_column(String(40))
    language: Mapped[Optional[str]] = mapped_column(String(40))
    disallow: Mapped[Optional[str]] = mapped_column(String(200))
    allow: Mapped[Optional[str]] = mapped_column(String(200))
    insecure: Mapped[Optional[str]] = mapped_column(String(40))
    trustrpid: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    progressinband: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no', 'never'))
    promiscredir: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    useclientcode: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    accountcode: Mapped[Optional[str]] = mapped_column(String(80))
    setvar: Mapped[Optional[str]] = mapped_column(String(200))
    callerid: Mapped[Optional[str]] = mapped_column(String(40))
    amaflags: Mapped[Optional[str]] = mapped_column(String(40))
    callcounter: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    busylevel: Mapped[Optional[int]] = mapped_column(Integer)
    allowoverlap: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    allowsubscribe: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    videosupport: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    maxcallbitrate: Mapped[Optional[int]] = mapped_column(Integer)
    rfc2833compensate: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    mailbox: Mapped[Optional[str]] = mapped_column(String(40))
    session_timers: Mapped[Optional[str]] = mapped_column('session-timers', Enum('accept', 'refuse', 'originate'))
    session_expires: Mapped[Optional[int]] = mapped_column('session-expires', Integer)
    session_minse: Mapped[Optional[int]] = mapped_column('session-minse', Integer)
    session_refresher: Mapped[Optional[str]] = mapped_column('session-refresher', Enum('uac', 'uas'))
    t38pt_usertpsource: Mapped[Optional[str]] = mapped_column(String(40))
    regexten: Mapped[Optional[str]] = mapped_column(String(40))
    fromdomain: Mapped[Optional[str]] = mapped_column(String(40))
    fromuser: Mapped[Optional[str]] = mapped_column(String(40))
    qualify: Mapped[Optional[str]] = mapped_column(String(40))
    defaultip: Mapped[Optional[str]] = mapped_column(String(45))
    rtptimeout: Mapped[Optional[int]] = mapped_column(Integer)
    rtpholdtimeout: Mapped[Optional[int]] = mapped_column(Integer)
    sendrpid: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    outboundproxy: Mapped[Optional[str]] = mapped_column(String(40))
    callbackextension: Mapped[Optional[str]] = mapped_column(String(40))
    timert1: Mapped[Optional[int]] = mapped_column(Integer)
    timerb: Mapped[Optional[int]] = mapped_column(Integer)
    qualifyfreq: Mapped[Optional[int]] = mapped_column(Integer)
    constantssrc: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    contactpermit: Mapped[Optional[str]] = mapped_column(String(95))
    contactdeny: Mapped[Optional[str]] = mapped_column(String(95))
    usereqphone: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    textsupport: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    faxdetect: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    buggymwi: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    auth: Mapped[Optional[str]] = mapped_column(String(40))
    fullname: Mapped[Optional[str]] = mapped_column(String(40))
    trunkname: Mapped[Optional[str]] = mapped_column(String(40))
    cid_number: Mapped[Optional[str]] = mapped_column(String(40))
    callingpres: Mapped[Optional[str]] = mapped_column(
        Enum('allowed_not_screened', 'allowed_passed_screen', 'allowed_failed_screen', 'allowed', 'prohib_not_screened',
             'prohib_passed_screen', 'prohib_failed_screen', 'prohib'))
    mohinterpret: Mapped[Optional[str]] = mapped_column(String(40))
    mohsuggest: Mapped[Optional[str]] = mapped_column(String(40))
    parkinglot: Mapped[Optional[str]] = mapped_column(String(40))
    hasvoicemail: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    subscribemwi: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    vmexten: Mapped[Optional[str]] = mapped_column(String(40))
    autoframing: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    rtpkeepalive: Mapped[Optional[int]] = mapped_column(Integer)
    call_limit: Mapped[Optional[int]] = mapped_column('call-limit', Integer)
    g726nonstandard: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    ignoresdpversion: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    allowtransfer: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    dynamic: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    path: Mapped[Optional[str]] = mapped_column(String(256))
    supportpath: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))


class StirTn(Base):
    __tablename__ = 'stir_tn'

    id: Mapped[str] = mapped_column(String(80), primary_key=True)
    private_key_file: Mapped[Optional[str]] = mapped_column(String(1024))
    public_cert_url: Mapped[Optional[str]] = mapped_column(String(1024))
    attest_level: Mapped[Optional[str]] = mapped_column(String(1))
    send_mky: Mapped[Optional[str]] = mapped_column(Enum('0', '1', 'off', 'on', 'false', 'true', 'no', 'yes'))


class Voicemail(Base):
    __tablename__ = 'voicemail'
    __table_args__ = (
        Index('voicemail_context', 'context'),
        Index('voicemail_imapuser', 'imapuser'),
        Index('voicemail_mailbox', 'mailbox'),
        Index('voicemail_mailbox_context', 'mailbox', 'context')
    )

    uniqueid: Mapped[int] = mapped_column(Integer, primary_key=True)
    context: Mapped[str] = mapped_column(String(80))
    mailbox: Mapped[str] = mapped_column(String(80))
    password: Mapped[str] = mapped_column(String(80))
    fullname: Mapped[Optional[str]] = mapped_column(String(80))
    alias: Mapped[Optional[str]] = mapped_column(String(80))
    email: Mapped[Optional[str]] = mapped_column(String(80))
    pager: Mapped[Optional[str]] = mapped_column(String(80))
    attach: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    attachfmt: Mapped[Optional[str]] = mapped_column(String(10))
    serveremail: Mapped[Optional[str]] = mapped_column(String(80))
    language: Mapped[Optional[str]] = mapped_column(String(20))
    tz: Mapped[Optional[str]] = mapped_column(String(30))
    deletevoicemail: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    saycid: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    sendvoicemail: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    review: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    tempgreetwarn: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    operator: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    envelope: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    sayduration: Mapped[Optional[int]] = mapped_column(Integer)
    forcename: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    forcegreetings: Mapped[Optional[str]] = mapped_column(Enum('yes', 'no'))
    callback: Mapped[Optional[str]] = mapped_column(String(80))
    dialout: Mapped[Optional[str]] = mapped_column(String(80))
    exitcontext: Mapped[Optional[str]] = mapped_column(String(80))
    maxmsg: Mapped[Optional[int]] = mapped_column(Integer)
    volgain: Mapped[Optional[decimal.Decimal]] = mapped_column(DECIMAL(5, 2))
    imapuser: Mapped[Optional[str]] = mapped_column(String(80))
    imappassword: Mapped[Optional[str]] = mapped_column(String(80))
    imapserver: Mapped[Optional[str]] = mapped_column(String(80))
    imapport: Mapped[Optional[str]] = mapped_column(String(8))
    imapflags: Mapped[Optional[str]] = mapped_column(String(80))
    stamp: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime)


class MusiconholdEntry(Base):
    __tablename__ = 'musiconhold_entry'
    __table_args__ = (
        ForeignKeyConstraint(['name'], ['musiconhold.name'], name='fk_musiconhold_entry_name_musiconhold'),
    )

    name: Mapped[str] = mapped_column(String(80), primary_key=True)
    position: Mapped[int] = mapped_column(Integer, primary_key=True)
    entry: Mapped[str] = mapped_column(String(1024))

    musiconhold: Mapped['Musiconhold'] = relationship('Musiconhold', back_populates='musiconhold_entry')
