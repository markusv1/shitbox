#!/usr/bin/env python3
# Land Board terrain model, 5 m: reads only the window of Tallinn out of the big file (range requests) into TOORED/dtm.npz.
import os, numpy as np, rasterio
from rasterio.windows import from_bounds
from lae import T
os.environ.setdefault('CURL_CA_BUNDLE', '/etc/ssl/certs/ca-certificates.crt')
U = '/vsicurl/https://geoportaal.maaruum.ee/index.php?lang_id=1&plugin_act=otsing&andmetyyp=mp_korgusmudelid&dl=1&page_id=614&f=DTM_5m_eesti.tif'
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', GDAL_HTTP_USERAGENT='Mozilla/5.0', CPL_VSIL_CURL_CHUNK_SIZE=1048576, GDAL_HTTP_MAX_RETRY=5, GDAL_HTTP_RETRY_DELAY=3, GDAL_CACHEMAX=512):
    with rasterio.open(U) as d:
        print(d.crs, d.res, d.shape, d.block_shapes, d.nodata, d.overviews(1), flush=True)
        w = from_bounds(529000, 6578000, 557000, 6608000, d.transform).round_offsets().round_lengths()
        a = d.read(1, window=w).astype('f4'); t = d.window_transform(w); nd = d.nodata
        if nd is not None: a[a == nd] = np.nan
        a[a < -100] = np.nan
        np.savez_compressed(f'{T}/dtm.npz', a=np.round(a, 2), x0=t.c, y0=t.f, r=d.res[0]); print(a.shape, np.nanmin(a), np.nanmax(a))
